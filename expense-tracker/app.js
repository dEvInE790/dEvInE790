(() => {
  "use strict";

  const CATEGORIES = ["Food", "Transport", "Housing", "Bills", "Shopping", "Health", "Entertainment", "Other"];
  const STORE_KEY = "expense-tracker.expenses";
  const CURRENCY_KEY = "expense-tracker.currency";
  const $ = (id) => document.getElementById(id);

  // Each expense: { id, name, cents, category, date }. Money is kept in whole
  // cents so that adding amounts never picks up rounding errors.
  const isExpense = (e) =>
    e && typeof e.id === "string" && typeof e.name === "string" &&
    Number.isSafeInteger(e.cents) && e.cents > 0 &&
    CATEGORIES.includes(e.category) && !Number.isNaN(Date.parse(e.date));

  function warn(message) {
    $("storage-warning").textContent = message;
    $("storage-warning").hidden = !message;
  }

  function load() {
    let raw = null;
    try {
      raw = localStorage.getItem(STORE_KEY);
      if (raw === null) return [];
      const data = JSON.parse(raw);
      const valid = data.filter(isExpense);
      if (valid.length === data.length) return valid;
      localStorage.setItem(STORE_KEY + ".backup", raw);
      warn("Some saved expenses couldn't be read, so they aren't shown.");
      return valid;
    } catch {
      try { if (raw) localStorage.setItem(STORE_KEY + ".backup", raw); } catch { /* storage unavailable */ }
      warn("Your saved expenses couldn't be loaded.");
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(expenses));
    } catch {
      warn("Your browser isn't allowing this page to save. Expenses will be lost when you close it.");
    }
  }

  // Accepts 12, 12.5, 12.50 and 1,250.00. Returns cents, or null if invalid.
  function parseAmount(text) {
    const t = text.trim();
    if (!/^(\d+|\d{1,3}(,\d{3})+)?(\.\d{1,2})?$/.test(t) || !/\d/.test(t)) return null;
    const [whole, fraction = ""] = t.replace(/,/g, "").split(".");
    const cents = Number(whole || 0) * 100 + Number(fraction.padEnd(2, "0"));
    return cents > 0 && cents <= 99999999999 ? cents : null;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const dateFormat = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" });
  let money;
  function setCurrency(code) {
    const format = new Intl.NumberFormat(undefined, { style: "currency", currency: code, currencyDisplay: "narrowSymbol" });
    money = (cents) => format.format(cents / 100);
  }

  function render() {
    const total = expenses.reduce((sum, e) => sum + e.cents, 0);
    $("total").textContent = money(total);
    $("count").textContent = expenses.length === 1 ? "1 expense" : `${expenses.length} expenses`;

    const totals = CATEGORIES
      .map((name) => ({ name, cents: expenses.reduce((s, e) => (e.category === name ? s + e.cents : s), 0) }))
      .filter((c) => c.cents > 0)
      .sort((a, b) => b.cents - a.cents);
    $("bars").replaceChildren(...totals.map((c) => {
      const li = el("li");
      const label = el("div", "bar-label");
      label.append(el("span", "", c.name), el("span", "", money(c.cents)));
      const track = el("div", "track");
      const fill = el("div", "fill");
      fill.style.width = `${(c.cents / totals[0].cents) * 100}%`;
      track.append(fill);
      li.append(label, track);
      return li;
    }));
    if (!totals.length) $("bars").append(el("li", "muted", "Your spending by category will appear here."));

    $("list").replaceChildren(...expenses.map((e) => {
      const li = el("li");
      const info = el("div");
      info.append(el("p", "item-name", e.name), el("p", "muted", `${e.category}, ${dateFormat.format(new Date(e.date))}`));
      const del = el("button", "delete", "Delete");
      del.type = "button";
      del.setAttribute("aria-label", `Delete ${e.name}`);
      del.addEventListener("click", () => remove(e.id));
      li.append(info, el("span", "item-amount", money(e.cents)), del);
      return li;
    }));
    $("empty").hidden = expenses.length > 0;
  }

  let deleted = null;
  let toastTimer;
  function hideToast() {
    clearTimeout(toastTimer);
    $("toast").hidden = true;
    deleted = null;
  }

  function remove(id) {
    const index = expenses.findIndex((e) => e.id === id);
    if (index < 0) return;
    const [expense] = expenses.splice(index, 1);
    save();
    render();
    deleted = { expense, index };
    $("toast").hidden = false;
    $("toast-text").textContent = `Deleted ${expense.name}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 8000);
    $("list-title").focus({ preventScroll: true });
  }

  $("undo").addEventListener("click", () => {
    if (deleted) {
      expenses.splice(deleted.index, 0, deleted.expense);
      save();
      render();
    }
    hideToast();
    $("list-title").focus({ preventScroll: true });
  });

  function setError(id, message) {
    $(`${id}-error`).textContent = message;
    $(id).setAttribute("aria-invalid", String(Boolean(message)));
  }
  for (const id of ["name", "amount"]) $(id).addEventListener("input", () => setError(id, ""));

  $("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("name").value.trim();
    const cents = parseAmount($("amount").value);
    setError("name", name ? "" : "Enter a name, like Groceries.");
    setError("amount", cents ? "" : "Enter an amount above zero, like 12.50.");
    if (!name || !cents) {
      $(name ? "amount" : "name").focus();
      return;
    }
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    expenses.unshift({ id, name, cents, category: $("category").value, date: new Date().toISOString() });
    save();
    render();
    $("name").value = "";
    $("amount").value = "";
    $("name").focus();
  });

  $("currency").addEventListener("change", (event) => {
    setCurrency(event.target.value);
    try { localStorage.setItem(CURRENCY_KEY, event.target.value); } catch { /* choice just isn't remembered */ }
    render();
  });

  // Keep several open tabs in step, so one can't overwrite another's changes.
  window.addEventListener("storage", (event) => {
    if (event.key !== STORE_KEY && event.key !== null) return;
    expenses = load();
    hideToast();
    render();
  });

  $("category").append(...CATEGORIES.map((name) => new Option(name, name)));
  let saved = null;
  try { saved = localStorage.getItem(CURRENCY_KEY); } catch { /* use the default */ }
  if ([...$("currency").options].some((o) => o.value === saved)) $("currency").value = saved;
  setCurrency($("currency").value);
  let expenses = load();
  render();
})();
