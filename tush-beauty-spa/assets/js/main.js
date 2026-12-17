/* =========================================================
   Tush Beauty Spa Houston — interactions & motion
   GSAP + ScrollTrigger for animation, Lenis for smooth scrolling.
   Everything degrades gracefully: with reduced motion or if the
   animation libraries fail to load, all content and features still work.
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     CONFIG — edit these values
     --------------------------------------------------------- */
  const CONFIG = {
    // Booking requests are sent as a text message to this number (E.164 format).
    smsNumber: '+13463155575',
    smsDisplay: '346-315-5575',
    // Optional: a form service endpoint (e.g. https://formspree.io/f/xxxx) to receive
    // booking requests by email instead. Can also be set with data-endpoint on the <form>.
    formEndpoint: '',
    // Online booking calendar
    booking: {
      timeZone: 'America/Chicago',     // Fulshear, Texas
      openDays: [0, 1, 2, 3, 4, 5, 6], // 0 = Sunday … 6 = Saturday
      closedDates: [],                 // e.g. ['2026-12-25', '2027-01-01']
      firstSlot: '09:00',              // earliest start time (24h)
      lastSlot: '20:00',               // latest start time (24h); the spa closes at 10pm
      slotMinutes: 60,                 // gap between start times
      leadMinutes: 120,                // minimum notice for same-day requests
      windowDays: 60,                  // how far ahead clients can request
      calendarMinutes: 60,             // length of the "save the date" calendar entry
      location: 'Tush Beauty Spa Houston, Fulshear, TX',
    },
  };

  /* Genuine customer reviews ONLY. The Reviews section stays hidden while this is empty.
     Example entry:
     { quote: 'My skin has never felt so good…', name: 'Client first name', detail: 'HydraFacial' } */
  const REVIEWS = [];

  /* --------------------------------------------------------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const animate = hasGSAP && !reduceMotion;
  const gsap = window.gsap;

  if (hasGSAP) gsap.registerPlugin(window.ScrollTrigger);
  const ST = window.ScrollTrigger;

  /* ---------- Year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (animate && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on('scroll', ST.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const stopScroll = () => { if (lenis) lenis.stop(); else document.body.style.overflow = 'hidden'; };
  const startScroll = () => { if (lenis) lenis.start(); document.body.style.overflow = ''; };

  const navH = () => ($('#nav') ? $('#nav').offsetHeight : 70);
  const scrollToTarget = (target, immediate = false) => {
    const y = target.id === 'home' ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - (target.id === 'contact' ? 0 : navH() * 0.6));
    if (lenis) lenis.scrollTo(y, { immediate, force: true, duration: 1.4 });
    else window.scrollTo({ top: y, behavior: immediate || reduceMotion ? 'auto' : 'smooth' });
  };

  /* ---------- Split text into masked words ---------- */
  const splitWords = (el) => {
    const nodes = Array.from(el.childNodes);
    el.textContent = '';
    nodes.forEach((node) => {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { el.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.className = 'w__i'; i.textContent = part;
          w.appendChild(i); el.appendChild(w);
        });
      } else {
        const w = document.createElement('span'); w.className = 'w';
        const i = document.createElement('span'); i.className = 'w__i';
        i.appendChild(node); w.appendChild(i); el.appendChild(w);
      }
    });
    return $$('.w__i', el);
  };

  /* =========================================================
     PRELOADER → HERO ENTRANCE
     ========================================================= */
  const preloader = $('#preloader');
  const heroTl = () => {
    if (!animate) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.arch', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0)
      .to('.arch img', { scale: 1, duration: 2.4, ease: 'power3.out' }, 0.1)
      .to('.hero__line', { yPercent: 0, duration: 1.4, stagger: 0.12 }, 0.25)
      .to('.hero__script > span', { clipPath: 'inset(-30% -10% -40% -10%)', duration: 1.9, ease: 'power2.inOut' }, 0.6)
      .to('.arch-outline', { autoAlpha: 1, x: 18, y: -18, duration: 1.6 }, 0.7)
      .to('[data-hero-fade]', { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1 }, 0.75)
      .to('.seal', { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.4 }, 1)
      .to('#nav', { yPercent: 0, autoAlpha: 1, duration: 1.2 }, 0.6)
      .to('.botanical--hero .botanical__stem', { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut' }, 0.4)
      .to('.botanical--hero use', { scale: 1, autoAlpha: 1, duration: 1, stagger: 0.08, ease: 'back.out(1.6)' }, 0.9)
      .to('.hero__scroll', { autoAlpha: 1, duration: 1 }, 1.4);
  };

  const setHeroInitial = () => {
    if (!animate) return;
    gsap.set('.arch', { clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set('.arch img', { scale: 1.35 });
    gsap.set('.hero__line', { yPercent: 115 });
    gsap.set('.hero__script > span', { clipPath: 'inset(-30% 110% -40% -10%)' });
    gsap.set('.arch-outline', { autoAlpha: 0, x: 0, y: 0 });
    gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 30 });
    gsap.set('.seal', { autoAlpha: 0, scale: 0.4, rotate: -90 });
    gsap.set('#nav', { yPercent: -100, autoAlpha: 0 });
    gsap.set('.hero__scroll', { autoAlpha: 0 });
    $$('.botanical--hero .botanical__stem').forEach((p) => {
      const len = p.getTotalLength(); gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    gsap.set('.botanical--hero use', { scale: 0, autoAlpha: 0, transformOrigin: '0% 50%' });
  };

  const runPreloader = () => {
    if (!preloader) return Promise.resolve();
    if (!animate) { preloader.remove(); return Promise.resolve(); }

    let seen = false;
    try { seen = sessionStorage.getItem('tbs-intro') === '1'; sessionStorage.setItem('tbs-intro', '1'); } catch (e) { /* storage unavailable */ }

    stopScroll();
    preloader.style.animation = 'none';
    const fontsReady = Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((r) => setTimeout(r, 1500)),
    ]);

    return fontsReady.then(() => new Promise((resolve) => {
      const lotus = $('.preloader__lotus', preloader);
      gsap.set(lotus, { strokeDasharray: 140, strokeDashoffset: 140 });
      gsap.set('.preloader__line > span', { yPercent: 110 });
      gsap.set('.preloader__script', { clipPath: 'inset(-30% 110% -30% -10%)' });
      gsap.set('.preloader__city', { autoAlpha: 0, y: 10 });

      const speed = seen ? 0.55 : 1;
      const tl = gsap.timeline({
        defaults: { ease: 'expo.out' },
        onComplete: () => { preloader.remove(); startScroll(); resolve(); },
      });
      tl.timeScale(1 / speed);
      tl.to(lotus, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, 0)
        .to('.preloader__line > span', { yPercent: 0, duration: 1.1 }, 0.2)
        .to('.preloader__script', { clipPath: 'inset(-30% -10% -30% -10%)', duration: 1.2, ease: 'power2.inOut' }, 0.5)
        .to('.preloader__city', { autoAlpha: 1, y: 0, duration: 0.8 }, 0.7)
        .to('.preloader__bar span', { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0.2)
        .to('.preloader__inner', { autoAlpha: 0, y: -30, duration: 0.6, ease: 'power2.in' }, 1.7)
        .to('.preloader__panel--b', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 2.0)
        .to('.preloader__panel--a', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 2.12)
        .add(heroTl, 2.35);
    }));
  };

  /* =========================================================
     NAVIGATION
     ========================================================= */
  const nav = $('#nav');
  const mbar = $('#mbar');
  let lastY = window.scrollY;
  let ticking = false;
  let menuOpen = false;
  let contactVisible = false;

  const onScroll = () => {
    const y = window.scrollY;
    if (nav) {
      nav.classList.toggle('is-scrolled', y > 40);
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (!menuOpen && y > window.innerHeight * 0.9 && goingDown) nav.classList.add('is-hidden');
      else if (goingUp || y < window.innerHeight * 0.9) nav.classList.remove('is-hidden');
    }
    if (mbar) mbar.classList.toggle('is-visible', y > window.innerHeight * 0.75 && !contactVisible);
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Active section highlighting
  const navLinks = $$('.nav__links a');
  const sections = ['home', 'about', 'services', 'gallery', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target.id === 'contact') {
          contactVisible = entry.isIntersecting;
          if (mbar && contactVisible) mbar.classList.remove('is-visible');
        }
        if (entry.isIntersecting) {
          navLinks.forEach((a) => {
            const active = a.getAttribute('href') === `#${entry.target.id}`;
            a.classList.toggle('is-active', active);
            if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Mobile menu ---------- */
  const menu = $('#mobileMenu');
  const toggle = $('#menuToggle');
  const pageRegions = [$('#main'), $('.footer'), mbar].filter(Boolean);

  const openMenu = () => {
    if (!menu || menuOpen) return;
    menuOpen = true;
    root.classList.add('menu-open');
    menu.classList.add('is-open');
    menu.removeAttribute('inert'); menu.setAttribute('aria-hidden', 'false');
    pageRegions.forEach((r) => r.setAttribute('inert', ''));
    toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', 'Close menu');
    nav.classList.remove('is-hidden');
    stopScroll();
    if (animate) {
      gsap.timeline()
        .fromTo('.menu__bg', { clipPath: 'circle(0% at calc(100% - 48px) 42px)' }, { clipPath: 'circle(150% at calc(100% - 48px) 42px)', duration: 0.9, ease: 'expo.inOut' })
        .fromTo('.menu__list a', { yPercent: 105 }, { yPercent: 0, duration: 1, stagger: 0.06, ease: 'expo.out' }, 0.35)
        .fromTo('.menu__foot > *', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05, ease: 'expo.out' }, 0.55);
    } else {
      $('.menu__bg').style.clipPath = 'circle(150% at 50% 50%)';
    }
    setTimeout(() => { const first = $('.menu__list a'); if (first) first.focus(); }, animate ? 400 : 0);
  };

  const closeMenu = (returnFocus = true) => new Promise((resolve) => {
    if (!menu || !menuOpen) { resolve(); return; }
    menuOpen = false;
    toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu');
    pageRegions.forEach((r) => r.removeAttribute('inert'));
    const finish = () => {
      menu.classList.remove('is-open');
      menu.setAttribute('inert', ''); menu.setAttribute('aria-hidden', 'true');
      root.classList.remove('menu-open');
      startScroll();
      if (returnFocus) toggle.focus();
      resolve();
    };
    if (animate) {
      gsap.timeline({ onComplete: finish })
        .to('.menu__list a, .menu__foot > *', { autoAlpha: 0, duration: 0.3, ease: 'power2.in' })
        .to('.menu__bg', { clipPath: 'circle(0% at calc(100% - 48px) 42px)', duration: 0.7, ease: 'expo.inOut' }, 0.1)
        .set('.menu__list a, .menu__foot > *', { autoAlpha: 1 });
    } else finish();
  });

  if (toggle) toggle.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) closeMenu(); });

  /* ---------- In-page navigation with curtain transition ---------- */
  const curtain = $('#curtain');
  let transitioning = false;

  const focusSection = (target) => {
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  // after an instant jump, make sure anything now on screen has been revealed
  const revealInView = () => {
    if (!animate) return;
    requestAnimationFrame(() => $$('[data-reveal]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0 && +getComputedStyle(el).opacity < 1) gsap.to(el, { autoAlpha: 1, y: 0, duration: 1.1, delay: 0.25, ease: 'expo.out', overwrite: true });
    }));
  };

  const goTo = (target, opts = {}) => {
    if (!target || transitioning) return Promise.resolve();
    const distance = Math.abs(target.getBoundingClientRect().top);
    const far = distance > window.innerHeight * 1.6;
    if (history.replaceState) history.replaceState(null, '', `#${target.id}`);

    if (!animate || !far || !curtain) {
      scrollToTarget(target);
      if (!opts.keepFocus) setTimeout(() => focusSection(target), animate ? 900 : 50);
      return new Promise((r) => setTimeout(r, animate ? 1000 : 50));
    }

    transitioning = true;
    return new Promise((resolve) => {
      gsap.timeline({ onComplete: () => { transitioning = false; gsap.set(curtain, { yPercent: 101 }); resolve(); } })
        .set(curtain, { yPercent: 101 })
        .to(curtain, { yPercent: 0, duration: 0.65, ease: 'expo.inOut' })
        .to('.curtain__lotus', { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, 0.35)
        .add(() => { scrollToTarget(target, true); ST.update(); revealInView(); if (!opts.keepFocus) focusSection(target); })
        .to('.curtain__lotus', { autoAlpha: 0, duration: 0.25 }, '+=0.15')
        .to(curtain, { yPercent: -101, duration: 0.8, ease: 'expo.inOut' }, '<');
    });
  };

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.getAttribute('href').slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    if (a.hasAttribute('data-book')) return; // handled by booking logic
    if (id === 'book') { // general "Book Now" buttons open the booking flow
      if (menuOpen) closeMenu(false).then(() => book(''));
      else book('');
      return;
    }
    if (menuOpen) closeMenu(false).then(() => goTo(target));
    else goTo(target);
  });

  /* =========================================================
     SCROLL ANIMATIONS
     ========================================================= */
  const initScrollAnimations = () => {
    if (!animate) return;

    // Split headings
    $$('[data-split]').forEach((el) => {
      const words = splitWords(el);
      gsap.set(words, { yPercent: 110 });
      ST.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.3, stagger: 0.07, ease: 'expo.out' }),
      });
    });

    // Script "handwritten" reveal
    $$('[data-script-reveal]').forEach((el) => {
      gsap.set(el, { clipPath: 'inset(-30% 110% -40% -10%)' });
      ST.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(el, { clipPath: 'inset(-30% -10% -40% -10%)', duration: 1.8, delay: 0.3, ease: 'power2.inOut' }),
      });
    });

    // Generic fade-up reveals (batched for natural stagger)
    gsap.set('[data-reveal]', { autoAlpha: 0, y: 40 });
    ST.batch('[data-reveal]', {
      start: 'top 90%', once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', overwrite: true }),
    });

    // Image clip + scale reveals
    $$('[data-img-reveal]').forEach((el) => {
      const pic = $('picture', el) || el.firstElementChild;
      gsap.set(el, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(pic, { scale: 1.3, transformOrigin: '50% 60%' });
      ST.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => {
          gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
          gsap.to(pic, { scale: 1, duration: 2.2, ease: 'expo.out' });
        },
      });
    });

    // Parallax
    $$('[data-parallax]').forEach((el) => {
      const amt = parseFloat(el.dataset.parallax) || 10;
      gsap.fromTo(el, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $$('[data-parallax-img]').forEach((img) => {
      gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.closest('section') || img, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // Hero scroll-out
    gsap.to('.hero__copy', { yPercent: -12, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__visual', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // Service cards
    const cards = $$('.service-card');
    gsap.set(cards, { autoAlpha: 0, yPercent: 14 });
    cards.forEach((card) => {
      const shapes = $$('.service-card__art path, .service-card__art circle', card);
      shapes.forEach((s) => {
        const len = typeof s.getTotalLength === 'function' ? s.getTotalLength() : 300;
        gsap.set(s, { strokeDasharray: len, strokeDashoffset: len });
      });
      ST.create({
        trigger: card, start: 'top 92%', once: true,
        onEnter: () => {
          gsap.to(card, { autoAlpha: 1, yPercent: 0, duration: 1.3, ease: 'expo.out' });
          gsap.to(shapes, { strokeDashoffset: 0, duration: 2.2, stagger: 0.08, delay: 0.3, ease: 'power2.inOut' });
        },
      });
    });

    // Gallery stagger + inner parallax
    $$('.g-item').forEach((item, i) => {
      gsap.from(item, { autoAlpha: 0, y: 60, duration: 1.3, delay: (i % 3) * 0.08, ease: 'expo.out', scrollTrigger: { trigger: item, start: 'top 92%', once: true } });
    });

    // Botanical draw (contact)
    $$('.botanical--contact').forEach((svg) => {
      const stem = $('.botanical__stem', svg);
      const len = stem.getTotalLength();
      gsap.set(stem, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set($$('use', svg), { scale: 0, autoAlpha: 0, transformOrigin: '0% 50%' });
      ST.create({
        trigger: svg.parentElement, start: 'top 70%', once: true,
        onEnter: () => {
          gsap.to(stem, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut' });
          gsap.to($$('use', svg), { scale: 1, autoAlpha: 1, duration: 1, stagger: 0.09, delay: 0.5, ease: 'back.out(1.6)' });
        },
      });
    });

    // Ornament line draw
    $$('.ornament__line').forEach((l) => gsap.from(l, { scaleX: 0, transformOrigin: 'left', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: l, start: 'top 90%', once: true } }));

    // Footer giant word
    gsap.fromTo('.footer__giant', { yPercent: 50 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    // Marquee: GSAP-driven so it can react to scroll velocity
    const track = $('.marquee__track');
    if (track) {
      track.style.animation = 'none';
      const loop = gsap.to(track, { xPercent: -50, duration: 48, ease: 'none', repeat: -1 });
      let boost = gsap.quickTo(loop, 'timeScale', { duration: 0.6, ease: 'power2.out' });
      ST.create({
        trigger: '.marquee', start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => {
          const v = Math.min(Math.abs(self.getVelocity()) / 300, 6);
          boost(1 + v);
          clearTimeout(track._t);
          track._t = setTimeout(() => boost(1), 120);
        },
        onToggle: (self) => (self.isActive ? loop.resume() : loop.pause()),
      });
    }

    window.addEventListener('load', () => ST.refresh());
    if (document.fonts) document.fonts.ready.then(() => ST.refresh());
  };

  /* =========================================================
     CURSOR + MAGNETIC BUTTONS
     ========================================================= */
  const initCursor = () => {
    if (!animate || !finePointer) return;
    const cursor = $('.cursor');
    if (!cursor) return;
    root.classList.add('has-cursor');
    const dot = $('.cursor__dot', cursor);
    const ring = $('.cursor__ring', cursor);
    const label = $('.cursor__label', cursor);
    const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
    gsap.set([dot, ring], { x: -100, y: -100 });

    window.addEventListener('pointermove', (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); cursor.classList.remove('is-hidden'); }, { passive: true });
    document.addEventListener('pointerleave', () => cursor.classList.add('is-hidden'));
    document.addEventListener('pointerover', (e) => {
      const labelled = e.target.closest('[data-cursor]');
      const interactive = e.target.closest('a, button, select, input, [role="button"]');
      cursor.classList.toggle('is-label', !!labelled);
      cursor.classList.toggle('is-hover', !labelled && !!interactive);
      label.textContent = labelled ? labelled.dataset.cursor : '';
    });

    $$('[data-magnetic]').forEach((el) => {
      const mx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      const my = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - (r.left + r.width / 2)) * 0.22);
        my((e.clientY - (r.top + r.height / 2)) * 0.3);
      });
      el.addEventListener('pointerleave', () => { mx(0); my(0); });
    });
  };

  /* =========================================================
     HERO GOLD DUST (canvas)
     ========================================================= */
  const initDust = () => {
    const canvas = $('#goldDust');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0; let h = 0; let parts = []; let running = false; let raf = 0;

    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 32;
    const sctx = sprite.getContext('2d');
    const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(250, 230, 180, 1)');
    grad.addColorStop(0.25, 'rgba(226, 190, 120, .7)');
    grad.addColorStop(1, 'rgba(201, 164, 92, 0)');
    sctx.fillStyle = grad; sctx.fillRect(0, 0, 32, 32);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, (w * h) / 22000));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 2 + Math.random() * 7, vy: 0.08 + Math.random() * 0.3,
        ph: Math.random() * Math.PI * 2, sp: 0.004 + Math.random() * 0.01, a: 0.2 + Math.random() * 0.6,
      }));
    };
    const draw = (still) => {
      ctx.clearRect(0, 0, w, h);
      parts.forEach((p) => {
        if (!still) {
          p.y -= p.vy; p.ph += p.sp; p.x += Math.sin(p.ph) * 0.25;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        }
        ctx.globalAlpha = p.a * (0.55 + 0.45 * Math.sin(p.ph * 2));
        ctx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      });
    };
    const loop = () => { draw(false); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running && !reduceMotion) { running = true; loop(); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    resize();
    if (reduceMotion) { draw(true); return; }
    window.addEventListener('resize', () => { resize(); if (!running) draw(true); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(canvas);
    } else start();
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  };

  /* =========================================================
     SERVICES: LEARN MORE DIALOG + BOOK NOW
     ========================================================= */
  const book = (service) => {
    if (bookingApi) bookingApi.start(service);
    goTo($('#book') || $('#contact'), { keepFocus: true }).then(() => {
      const card = $('.booking');
      if (animate && card) gsap.to(card, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', overwrite: true });
      if (bookingApi) requestAnimationFrame(() => bookingApi.focusCurrent());
    });
  };

  $$('[data-book]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('[data-service]');
      book(card ? card.dataset.service : '');
    });
  });

  const modal = $('#serviceModal');
  let modalService = '';
  const openModal = (card) => {
    if (!modal || typeof modal.showModal !== 'function') return;
    modalService = card.dataset.service;
    $('#modalTitle').textContent = $('.service-card__title', card).textContent;
    $('#modalNum').textContent = $('.service-card__num', card).textContent;
    $('#modalText').innerHTML = $('.service-card__more', card).innerHTML;
    const priceEl = $('#modalPrice');
    priceEl.textContent = card.dataset.price || '';
    priceEl.hidden = !card.dataset.price;
    const art = $('#modalArt');
    art.innerHTML = '';
    const media = $('.service-card__media', card).cloneNode(true);
    media.style.cssText = card.getAttribute('style') || '';
    $$('path, circle', media).forEach((s) => { s.style.strokeDasharray = ''; s.style.strokeDashoffset = ''; });
    art.appendChild(media);
    modal.showModal();
    stopScroll();
    if (animate) {
      gsap.fromTo(modal, { autoAlpha: 0, y: 40, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, ease: 'expo.out' });
      gsap.fromTo($$('.modal__body > *', modal), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.05, delay: 0.15, ease: 'expo.out' });
    }
  };
  const closeModal = () => {
    if (!modal || !modal.open) return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => { modal.close(); resolve(); };
      if (animate) gsap.to(modal, { autoAlpha: 0, y: 20, duration: 0.35, ease: 'power2.in', onComplete: done });
      else done();
    });
  };
  if (modal) {
    modal.addEventListener('close', () => { startScroll(); if (animate) gsap.set(modal, { clearProps: 'opacity,visibility,transform' }); });
    modal.addEventListener('cancel', (e) => { e.preventDefault(); closeModal(); });
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
    $('#modalBook').addEventListener('click', (e) => { e.preventDefault(); closeModal().then(() => book(modalService)); });
  }
  $$('[data-learn-more]').forEach((btn) => btn.addEventListener('click', () => openModal(btn.closest('.service-card'))));

  /* =========================================================
     GALLERY LIGHTBOX
     ========================================================= */
  const lightbox = $('#lightbox');
  const lbItems = $$('[data-lightbox]').map((btn) => {
    const img = $('img', btn);
    const cap = $('.g-item__cap', btn);
    return { src: img.currentSrc || img.src, fallback: img.src, alt: img.alt, caption: cap ? cap.textContent.replace(/^\s*\d+\s*/, '').trim() : '' };
  });
  let lbIndex = 0;
  const lbShow = (i, dir = 0) => {
    lbIndex = (i + lbItems.length) % lbItems.length;
    const item = lbItems[lbIndex];
    const img = $('#lbImg'); const cap = $('#lbCap');
    const apply = () => { img.src = item.src || item.fallback; img.alt = item.alt; cap.textContent = item.caption; };
    if (animate && dir) {
      gsap.to(img, { autoAlpha: 0, x: -30 * dir, duration: 0.25, ease: 'power2.in', onComplete: () => { apply(); gsap.fromTo(img, { autoAlpha: 0, x: 30 * dir }, { autoAlpha: 1, x: 0, duration: 0.6, ease: 'expo.out' }); } });
    } else apply();
  };
  if (lightbox && typeof lightbox.showModal === 'function') {
    $$('[data-lightbox]').forEach((btn) => btn.addEventListener('click', () => {
      // refresh currentSrc now that images have loaded
      const img = $('img', btn); const idx = +btn.dataset.lightbox;
      lbItems[idx].src = img.currentSrc || img.src;
      lbShow(idx);
      lightbox.showModal(); stopScroll();
      if (animate) gsap.fromTo('.lightbox__figure', { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'expo.out' });
    }));
    lightbox.addEventListener('close', startScroll);
    lightbox.addEventListener('click', (e) => {
      if (e.target.closest('[data-close]') || e.target === lightbox) lightbox.close();
      else if (e.target.closest('[data-prev]')) lbShow(lbIndex - 1, -1);
      else if (e.target.closest('[data-next]')) lbShow(lbIndex + 1, 1);
    });
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') lbShow(lbIndex - 1, -1);
      if (e.key === 'ArrowRight') lbShow(lbIndex + 1, 1);
    });
  }

  /* =========================================================
     ONLINE BOOKING (4-step request flow)
     Treatment → Date & time → Details → Review → Confirmation.
     Requests go to CONFIG.formEndpoint when set, otherwise they are
     sent as a ready-written text message to CONFIG.smsNumber.
     ========================================================= */
  const bookingApi = (() => {
    const app = $('#bookingApp');
    const form = $('#bookingForm');
    if (!app || !form) return null;
    const B = CONFIG.booking;
    const pad = (n) => String(n).padStart(2, '0');
    const steps = $$('.bk-step', form);
    const done = $('#bkDone');
    const state = { step: 1, treatment: '', price: '', date: '', time: '', ref: '', viewY: 0, viewM: 0, focusDate: '' };

    /* ---------- dates (all in the spa's time zone) ---------- */
    const zoneParts = (d = new Date()) => {
      const p = {};
      new Intl.DateTimeFormat('en-US', { timeZone: B.timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(d).forEach(({ type, value }) => { p[type] = +value; });
      if (p.hour === 24) p.hour = 0;
      return p;
    };
    const keyOf = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;
    const toUTC = (key) => { const [y, m, d] = key.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
    const fromUTC = (dt) => keyOf(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
    const addDays = (key, n) => { const dt = toUTC(key); dt.setUTCDate(dt.getUTCDate() + n); return fromUTC(dt); };
    const fmtDate = (key, opts = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) => toUTC(key).toLocaleDateString('en-US', { timeZone: 'UTC', ...opts });
    const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
    const fmtTime = (min) => { const h = Math.floor(min / 60); const m = min % 60; return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? 'am' : 'pm'}`; };
    const now = () => { const p = zoneParts(); return { key: keyOf(p.year, p.month, p.day), min: p.hour * 60 + p.minute }; };
    // wall-clock time in the spa's zone → real Date (for calendar files)
    const zonedToDate = (key, min) => {
      const [y, m, d] = key.split('-').map(Number);
      const guess = Date.UTC(y, m - 1, d, Math.floor(min / 60), min % 60);
      let t = guess;
      for (let i = 0; i < 2; i++) {
        const p = zoneParts(new Date(t));
        const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
        t += guess - asUTC;
      }
      return new Date(t);
    };

    const slotsFor = (key) => {
      const n = now();
      const out = [];
      for (let t = toMin(B.firstSlot); t <= toMin(B.lastSlot); t += B.slotMinutes) {
        if (key === n.key && t < n.min + B.leadMinutes) continue;
        out.push(t);
      }
      return out;
    };
    const lastKey = () => addDays(now().key, B.windowDays);
    const isOpen = (key) => {
      const n = now();
      if (key < n.key || key > lastKey()) return false;
      if (!B.openDays.includes(toUTC(key).getUTCDay())) return false;
      if (B.closedDates.includes(key)) return false;
      return slotsFor(key).length > 0;
    };
    const firstOpen = () => { let k = now().key; for (let i = 0; i <= B.windowDays; i++, k = addDays(k, 1)) if (isOpen(k)) return k; return now().key; };

    /* ---------- calendar ---------- */
    const grid = $('#calGrid');
    const monthLabel = $('#calMonth');
    const prevBtn = $('#calPrev');
    const nextBtn = $('#calNext');
    const WD = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const WD_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const renderCalendar = (focus = false) => {
      const { viewY: y, viewM: m } = state;
      monthLabel.textContent = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', year: 'numeric' });
      const n = now();
      const [ny, nm] = n.key.split('-').map(Number);
      const [ly, lm] = lastKey().split('-').map(Number);
      prevBtn.disabled = y * 12 + m <= ny * 12 + nm;
      nextBtn.disabled = y * 12 + m >= ly * 12 + lm;

      const first = keyOf(y, m, 1);
      const offset = toUTC(first).getUTCDay();
      const daysIn = new Date(Date.UTC(y, m, 0)).getUTCDate();
      if (!state.focusDate || !state.focusDate.startsWith(`${y}-${pad(m)}`)) {
        state.focusDate = state.date && state.date.startsWith(`${y}-${pad(m)}`) ? state.date : (() => {
          for (let d = 1; d <= daysIn; d++) if (isOpen(keyOf(y, m, d))) return keyOf(y, m, d);
          return first;
        })();
      }

      grid.textContent = '';
      const head = document.createElement('div'); head.setAttribute('role', 'row'); head.className = 'bk-cal__row bk-cal__row--head';
      WD.forEach((w, i) => { const c = document.createElement('span'); c.setAttribute('role', 'columnheader'); c.className = 'bk-cal__wd'; c.innerHTML = `<abbr title="${WD_FULL[i]}">${w}</abbr>`; head.appendChild(c); });
      grid.appendChild(head);

      let row = null;
      const cells = offset + daysIn;
      for (let i = 0; i < Math.ceil(cells / 7) * 7; i++) {
        if (i % 7 === 0) { row = document.createElement('div'); row.setAttribute('role', 'row'); row.className = 'bk-cal__row'; grid.appendChild(row); }
        const cell = document.createElement('span'); cell.setAttribute('role', 'gridcell'); cell.className = 'bk-cal__cell';
        const d = i - offset + 1;
        if (d >= 1 && d <= daysIn) {
          const key = keyOf(y, m, d);
          const open = isOpen(key);
          const btn = document.createElement('button');
          btn.type = 'button'; btn.className = 'bk-day'; btn.textContent = String(d); btn.dataset.date = key;
          btn.setAttribute('aria-label', `${fmtDate(key)}${open ? '' : ', unavailable'}`);
          btn.setAttribute('aria-pressed', String(key === state.date));
          if (!open) { btn.setAttribute('aria-disabled', 'true'); btn.classList.add('is-off'); }
          if (key === n.key) btn.classList.add('is-today');
          btn.tabIndex = key === state.focusDate ? 0 : -1;
          cell.appendChild(btn);
        }
        row.appendChild(cell);
      }
      if (focus) { const f = $(`.bk-day[data-date="${state.focusDate}"]`, grid); if (f) f.focus(); }
    };

    const setView = (key) => { const [y, m] = key.split('-').map(Number); state.viewY = y; state.viewM = m; };
    const shiftMonth = (dir) => {
      let { viewY: y, viewM: m } = state; m += dir;
      if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; }
      state.viewY = y; state.viewM = m; state.focusDate = '';
      renderCalendar();
      if (animate) gsap.fromTo(grid, { opacity: 0, x: 18 * dir }, { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out' });
    };
    prevBtn.addEventListener('click', () => shiftMonth(-1));
    nextBtn.addEventListener('click', () => shiftMonth(1));

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.bk-day');
      if (!btn || btn.getAttribute('aria-disabled') === 'true') return;
      selectDate(btn.dataset.date);
    });
    grid.addEventListener('keydown', (e) => {
      const btn = e.target.closest('.bk-day');
      if (!btn) return;
      const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      let target = null;
      if (moves[e.key] !== undefined) target = addDays(btn.dataset.date, moves[e.key]);
      else if (e.key === 'Home') target = addDays(btn.dataset.date, -toUTC(btn.dataset.date).getUTCDay());
      else if (e.key === 'End') target = addDays(btn.dataset.date, 6 - toUTC(btn.dataset.date).getUTCDay());
      else if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); const dir = e.key === 'PageUp' ? -1 : 1; if (!(dir < 0 ? prevBtn : nextBtn).disabled) { shiftMonth(dir); renderCalendar(true); } return; }
      if (!target) return;
      e.preventDefault();
      if (target < now().key || target > lastKey()) return;
      state.focusDate = target;
      const [ty, tm] = target.split('-').map(Number);
      if (ty !== state.viewY || tm !== state.viewM) { state.viewY = ty; state.viewM = tm; }
      renderCalendar(true);
    });

    /* ---------- time slots ---------- */
    const timesWrap = $('#timesWrap');
    const timesEmpty = $('#timesEmpty');
    const renderTimes = () => {
      timesWrap.textContent = '';
      if (!state.date) { timesEmpty.hidden = false; return; }
      timesEmpty.hidden = true;
      const slots = slotsFor(state.date);
      if (state.time && !slots.includes(toMin(state.time))) state.time = '';
      const title = document.createElement('p'); title.className = 'bk-times__date';
      title.textContent = fmtDate(state.date, { weekday: 'long', month: 'long', day: 'numeric' });
      timesWrap.appendChild(title);
      const groups = [['Morning', 0, 720], ['Afternoon', 720, 1020], ['Evening', 1020, 1440]];
      groups.forEach(([label, from, to]) => {
        const list = slots.filter((t) => t >= from && t < to);
        if (!list.length) return;
        const g = document.createElement('div'); g.className = 'bk-times__group'; g.setAttribute('role', 'group');
        const id = `tg-${label.toLowerCase()}`;
        g.setAttribute('aria-labelledby', id);
        const l = document.createElement('p'); l.className = 'bk-times__label'; l.id = id; l.textContent = label;
        const row = document.createElement('div'); row.className = 'bk-slots';
        list.forEach((t) => {
          const value = `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
          const lab = document.createElement('label'); lab.className = 'bk-slot';
          const input = document.createElement('input'); input.type = 'radio'; input.name = 'time'; input.value = value; input.checked = value === state.time;
          const span = document.createElement('span'); span.textContent = fmtTime(t);
          lab.append(input, span); row.appendChild(lab);
        });
        g.append(l, row); timesWrap.appendChild(g);
      });
      if (animate) gsap.fromTo($$('.bk-slot', timesWrap), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.02, ease: 'expo.out' });
    };
    timesWrap.addEventListener('change', (e) => {
      if (e.target.name !== 'time') return;
      state.time = e.target.value; setError('time', ''); updateChosen();
    });

    const selectDate = (key) => {
      state.date = key; state.focusDate = key;
      setError('date', '');
      renderCalendar(true);
      renderTimes();
      updateChosen();
    };

    /* ---------- errors ---------- */
    const setError = (name, msg) => {
      const el = $(`#e-${name}`);
      if (el) el.textContent = msg;
      const field = form.elements[name];
      if (field && field.closest && field.closest('.field')) {
        field.closest('.field').classList.toggle('is-invalid', !!msg);
        field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      }
    };
    const shake = (el) => { if (animate && el) gsap.fromTo(el, { x: -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' }); };

    const validators = {
      name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
      phone: (v) => {
        const digits = v.replace(/\D/g, '');
        if (!v.trim()) return 'Please enter your mobile number so we can confirm your booking.';
        if (!/^[\d\s()+.-]+$/.test(v.trim()) || digits.length < 10 || digits.length > 15) return 'Please enter a valid phone number (at least 10 digits).';
        return '';
      },
      email: (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please check your email address, or leave it blank.'),
    };
    ['name', 'phone', 'email'].forEach((n) => {
      const f = form.elements[n];
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') setError(n, validators[n](f.value)); });
      f.addEventListener('blur', () => { if (f.value) setError(n, validators[n](f.value)); });
    });

    const checkStep = (n) => {
      if (n === 1) {
        if (state.treatment) return true;
        setError('treatment', 'Please choose a treatment to continue.');
        shake($('[data-step="1"] .bk-tiles')); $('input[name="treatment"]', form).focus();
        return false;
      }
      if (n === 2) {
        if (!state.date || !isOpen(state.date)) {
          setError('date', 'Please choose a date.'); shake($('#bkCal'));
          const f = $('.bk-day[tabindex="0"]', grid); if (f) f.focus();
          return false;
        }
        if (!state.time) {
          setError('time', 'Please choose a time.'); shake($('#bkTimes'));
          const f = $('input[name="time"]', timesWrap); if (f) f.focus();
          return false;
        }
        return true;
      }
      if (n === 3) {
        let first = null;
        ['name', 'phone', 'email'].forEach((k) => {
          const f = form.elements[k]; const msg = validators[k](f.value);
          setError(k, msg); if (msg && !first) first = f;
        });
        if (first) { first.focus(); shake(first.closest('.field')); return false; }
        return true;
      }
      if (n === 4) {
        if ($('#f-consent').checked) return true;
        setError('consent', 'Please tick the box to confirm you understand how booking works.');
        shake($('.bk-check')); $('#f-consent').focus();
        return false;
      }
      return true;
    };
    $('#f-consent').addEventListener('change', (e) => { if (e.target.checked) setError('consent', ''); });

    /* ---------- summary ---------- */
    const whenText = (short = false) => (state.date && state.time
      ? `${fmtDate(state.date, short ? { weekday: 'short', month: 'short', day: 'numeric' } : { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} at ${fmtTime(toMin(state.time))}`
      : state.date ? fmtDate(state.date, { weekday: 'short', month: 'short', day: 'numeric' }) : '');
    const treatmentText = () => (state.price ? `${state.treatment} · ${state.price}` : state.treatment);
    const chosen = $('#bkChosen');
    const updateChosen = () => {
      const parts = [treatmentText(), whenText(true)].filter(Boolean);
      $('#bkChosenText').textContent = parts.join('  ·  ');
      chosen.hidden = !(state.step > 1 && state.treatment);
    };
    const fillReview = () => {
      $('#rv-treatment').textContent = state.treatment;
      $('#rv-when').textContent = whenText();
      const d = form.elements;
      const lines = [d.name.value.trim(), d.phone.value.trim(), d.email.value.trim()].filter(Boolean);
      const fv = d.firstVisit.value; if (fv) lines.push(fv === 'Yes' ? 'First visit' : 'Returning client');
      const det = $('#rv-details'); det.textContent = '';
      lines.forEach((l, i) => { if (i) det.appendChild(document.createElement('br')); det.appendChild(document.createTextNode(l)); });
      if (d.notes.value.trim()) { const n = document.createElement('span'); n.className = 'bk-review__note'; n.textContent = `“${d.notes.value.trim()}”`; det.appendChild(n); }
      $('#rv-price').textContent = state.price || 'We\'ll advise you on the right treatment and price';
    };

    /* ---------- step navigation ---------- */
    const bar = $('#bkBar');
    const indicators = $$('[data-step-ind]', app);
    const showStep = (n, { focus = true } = {}) => {
      const prev = state.step;
      state.step = n;
      steps.forEach((s) => { s.hidden = +s.dataset.step !== n; });
      indicators.forEach((li) => {
        const i = +li.dataset.stepInd;
        li.classList.toggle('is-current', i === n);
        li.classList.toggle('is-done', i < n);
        if (i === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
        $('button', li).disabled = i >= n;
      });
      if (bar) bar.style.transform = `scaleX(${(n - 1) / 3})`;
      if (n === 2) { if (!state.date) { setView(firstOpen()); } else setView(state.date); renderCalendar(); renderTimes(); }
      if (n === 4) fillReview();
      updateChosen();
      const panel = steps[n - 1];
      if (animate && prev !== n) gsap.fromTo(panel, { opacity: 0, x: n > prev ? 28 : -28 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out', clearProps: 'transform' });
      if (focus) $('.bk-step__title', panel).focus({ preventScroll: true });
      // keep the top of the booking card in view on small screens
      const top = app.getBoundingClientRect().top;
      if (focus && prev !== n && (top < 0 || top > window.innerHeight * 0.6)) {
        const y = top + window.scrollY - navH() - 12;
        if (lenis) lenis.scrollTo(y, { duration: 0.8 }); else window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    };
    const next = () => { if (checkStep(state.step)) showStep(state.step + 1); };
    const back = () => { if (state.step > 1) showStep(state.step - 1); };
    $$('[data-next]', form).forEach((b) => b.addEventListener('click', next));
    $$('[data-back]', form).forEach((b) => b.addEventListener('click', back));
    app.addEventListener('click', (e) => {
      const g = e.target.closest('[data-goto]');
      if (g && !g.disabled) showStep(+g.dataset.goto);
    });
    // Enter in a text field moves forward instead of submitting early
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.matches('input:not([type="checkbox"]):not([type="radio"])') && state.step < 4) { e.preventDefault(); next(); }
    });

    /* ---------- treatment selection ---------- */
    const setTreatment = (value) => {
      const input = $$('input[name="treatment"]', form).find((i) => i.value === value);
      if (!input) return false;
      input.checked = true;
      state.treatment = input.value; state.price = input.dataset.price || '';
      setError('treatment', '');
      updateChosen();
      return true;
    };
    form.addEventListener('change', (e) => { if (e.target.name === 'treatment') setTreatment(e.target.value); });
    // a click (not keyboard arrows) on a treatment moves straight to the calendar
    $$('.bk-tile', form).forEach((tile) => tile.addEventListener('click', (e) => {
      if (e.detail === 0 || e.target.tagName === 'INPUT') return;
      setTimeout(() => { if (state.step === 1 && state.treatment) showStep(2); }, animate ? 380 : 0);
    }));

    /* ---------- submit ---------- */
    const endpoint = form.dataset.endpoint || CONFIG.formEndpoint;
    if (endpoint) $('#formNote span').textContent = 'Your request is sent securely to Tush Beauty Spa Houston. We\'ll text or call you to confirm your appointment.';

    const makeRef = () => {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let r = '';
      const rnd = window.crypto && window.crypto.getRandomValues ? window.crypto.getRandomValues(new Uint8Array(4)) : [0, 0, 0, 0].map(() => Math.floor(Math.random() * 256));
      rnd.forEach((b) => { r += chars[b % chars.length]; });
      return `TB-${state.date.slice(5).replace('-', '')}-${r}`;
    };

    const buildMessage = () => {
      const d = form.elements;
      return [
        'Hi Tush Beauty Spa! I\'d like to request an appointment.',
        `Ref: ${state.ref}`,
        `Treatment: ${state.treatment}${state.price ? ` (${state.price})` : ''}`,
        `Date: ${fmtDate(state.date)}`,
        `Time: ${fmtTime(toMin(state.time))}`,
        `Name: ${d.name.value.trim()}`,
        `Phone: ${d.phone.value.trim()}`,
        d.email.value.trim() && `Email: ${d.email.value.trim()}`,
        d.firstVisit.value && `First visit: ${d.firstVisit.value}`,
        d.notes.value.trim() && `Notes: ${d.notes.value.trim()}`,
        'Please let me know if this time is available. Thank you!',
      ].filter(Boolean).join('\n');
    };

    const calStamp = (dt) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const calendarLinks = () => {
      const start = zonedToDate(state.date, toMin(state.time));
      const end = new Date(start.getTime() + B.calendarMinutes * 60000);
      const title = `Tush Beauty Spa: ${state.treatment} (requested)`;
      const details = `Booking reference ${state.ref}. This is a booking request and is confirmed once Tush Beauty Spa Houston contacts you. Questions? Call ${CONFIG.smsDisplay}.`;
      const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${calStamp(start)}/${calStamp(end)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(B.location)}`;
      const esc = (s) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tush Beauty Spa Houston//Booking//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
        'BEGIN:VEVENT', `UID:${state.ref}@tushbeautyspa`, `DTSTAMP:${calStamp(new Date())}`, `DTSTART:${calStamp(start)}`, `DTEND:${calStamp(end)}`,
        `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(details)}`, `LOCATION:${esc(B.location)}`, 'STATUS:TENTATIVE',
        'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Tush Beauty Spa appointment', 'END:VALARM',
        'END:VEVENT', 'END:VCALENDAR',
      ].join('\r\n');
      return { gcal, ics };
    };

    let icsText = '';
    $('#icsLink').addEventListener('click', () => {
      const blob = new Blob([icsText], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = `tush-beauty-spa-${state.ref}.ics`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    });

    const showDone = (msg, viaSms) => {
      const smsHref = `sms:${CONFIG.smsNumber}?&body=${encodeURIComponent(msg)}`;
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      $('#smsLink').href = smsHref;
      $('#successMsg').textContent = msg;
      $('#doneRef').textContent = state.ref;
      $('#doneTreatment').textContent = treatmentText();
      $('#doneWhen').textContent = whenText();
      $('#doneName').textContent = form.elements.name.value.trim();
      const { gcal, ics } = calendarLinks();
      $('#gcalLink').href = gcal; icsText = ics;
      if (viaSms) {
        $('#doneStatus').textContent = 'One last step';
        $('#doneTitle').textContent = 'Send your request';
        $('#doneText').textContent = coarse
          ? `Your messages app should open with your request to ${CONFIG.smsDisplay}. Just press send. If it didn't open, tap the button below.`
          : `Text this request to ${CONFIG.smsDisplay} from your phone (tap the button, or copy the message), or call us. We'll reply to confirm your time.`;
        $('#smsLink').hidden = false;
      } else {
        $('#doneStatus').textContent = 'Request received';
        $('#doneTitle').textContent = 'Thank you!';
        $('#doneText').textContent = 'Your booking request has been sent. We\'ll text or call you shortly to confirm your appointment.';
        $('#smsLink').hidden = true;
      }
      form.hidden = true; chosen.hidden = true;
      $('#bkProgress').hidden = true; $('.bk-bar', app).hidden = true;
      done.hidden = false;
      done.focus({ preventScroll: true });
      const top = app.getBoundingClientRect().top;
      if (top < 0) { const y = top + window.scrollY - navH() - 12; if (lenis) lenis.scrollTo(y, { duration: 0.8 }); else window.scrollTo(0, y); }
      if (animate) {
        gsap.fromTo(done.children, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out' });
        gsap.fromTo('.bk-done__lotus', { scale: 0.6, rotate: -8 }, { scale: 1, rotate: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)' });
      }
      if (viaSms && coarse) setTimeout(() => { window.location.href = smsHref; }, 600);
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.step !== 4) { next(); return; }
      for (let s = 1; s <= 4; s++) {
        if (s === 2 && state.time && !slotsFor(state.date).includes(toMin(state.time))) {
          state.time = ''; showStep(2); setError('time', 'Sorry, that time has just passed. Please choose another.'); return;
        }
        if (!checkStep(s)) { if (s !== 4) { showStep(s); checkStep(s); } return; }
      }
      state.ref = makeRef();
      const msg = buildMessage();
      if (endpoint) {
        const btn = $('#bkSubmit');
        btn.disabled = true; btn.classList.add('is-loading');
        try {
          const fd = new FormData(form);
          fd.set('reference', state.ref);
          fd.set('date', fmtDate(state.date));
          fd.set('time', fmtTime(toMin(state.time)));
          fd.set('price', state.price);
          fd.set('_subject', `Booking request ${state.ref}: ${state.treatment}, ${whenText(true)}`);
          const res = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
          if (!res.ok) throw new Error(String(res.status));
          showDone(msg, false);
        } catch (err) {
          showDone(msg, true); // fall back to a text message
        } finally { btn.disabled = false; btn.classList.remove('is-loading'); }
      } else showDone(msg, true);
    });

    $('#copyMsg').addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const text = $('#successMsg').textContent;
      try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied ✓'; }
      catch (err) {
        $('.bk-done__msg-wrap').open = true;
        const range = document.createRange(); range.selectNodeContents($('#successMsg'));
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
        btn.textContent = 'Selected: press Ctrl/⌘+C';
      }
      setTimeout(() => { btn.textContent = 'Copy Message'; }, 2600);
    });

    $('#formReset').addEventListener('click', () => {
      form.reset();
      Object.assign(state, { treatment: '', price: '', date: '', time: '', ref: '', focusDate: '' });
      ['treatment', 'date', 'time', 'name', 'phone', 'email', 'consent'].forEach((n) => setError(n, ''));
      done.hidden = true; form.hidden = false;
      $('#bkProgress').hidden = false; $('.bk-bar', app).hidden = false;
      showStep(1);
    });

    showStep(1, { focus: false });

    return {
      /* preselect a treatment (from a Book Now button) and jump to the calendar */
      start(service) {
        if (!done.hidden) $('#formReset').click();
        if (service && setTreatment(service)) showStep(2, { focus: false });
        else if (state.step > 1 && !state.treatment) showStep(1, { focus: false });
      },
      focusCurrent() { $('.bk-step__title', steps[state.step - 1]).focus({ preventScroll: true }); },
    };
  })();

  /* =========================================================
     REVIEWS (genuine reviews only)
     ========================================================= */
  if (REVIEWS.length) {
    const grid = $('#reviewsGrid');
    REVIEWS.forEach((r) => {
      const fig = document.createElement('figure'); fig.className = 'review-card'; fig.setAttribute('data-reveal', '');
      const q = document.createElement('blockquote'); q.textContent = r.quote;
      const c = document.createElement('figcaption'); c.textContent = r.name;
      if (r.detail) { const s = document.createElement('span'); s.textContent = r.detail; c.appendChild(s); }
      fig.append(q, c); grid.appendChild(fig);
    });
    $('#reviews').hidden = false;
  }

  /* =========================================================
     BOOT
     ========================================================= */
  setHeroInitial();
  initScrollAnimations();
  initCursor();
  initDust();
  runPreloader().then(() => {
    if (location.hash && location.hash.length > 1) {
      const t = document.getElementById(location.hash.slice(1));
      if (t && t.id !== 'home') scrollToTarget(t, true);
    }
    if (hasGSAP) ST.refresh();
  });
})();
