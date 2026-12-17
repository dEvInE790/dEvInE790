# Tush Beauty Spa Houston — Website

A luxury single-page website for Tush Beauty Spa Houston. Plain HTML/CSS/JS with
no build step: open `index.html` or upload this folder as-is to any static host
(GitHub Pages, Netlify, Cloudflare Pages, etc.).

## What's here

```
index.html                 All page content (SEO-friendly, works without JavaScript)
assets/css/main.css        Design system + all styling
assets/js/main.js          Motion, navigation, dialogs, gallery, online booking
assets/vendor/             GSAP + ScrollTrigger (animation), Lenis (smooth scroll) — self-hosted
assets/fonts/              Cormorant Garamond, Pinyon Script, Jost (self-hosted woff2)
assets/img/                Optimised photos (WebP + JPEG), favicon, social share image
```

## Sections

Cinematic intro → Hero → Services (4 facial and skin treatments, each with a Learn More dialog and
Book Now) → Head-to-Toe Glow Rituals (5 body and bath treatments) → About → The Spa Experience gallery (with lightbox) → How booking works →
Booking & Contact (clickable phone numbers + 4-step online booking) → Footer. A sticky
Call / Book Now bar appears on phones.

## Before publishing — please check

1. **Service descriptions** are written to avoid medical claims. Have the
   business review them.
2. **Photos.** Every photograph on the site is a crop of the spa's own treatment-room
   photo. No stock photos are used. Service cards use original gold line-art instead
   of photos. To add real treatment photos later, put an image inside a card's
   `.service-card__media`:
   `<img class="service-card__photo" src="assets/img/hydrafacial.webp" alt="…" loading="lazy">`
   (higher-resolution originals of the room photo would also sharpen the gallery).

## Online booking — how it works

The Booking section has a 4-step booking flow:

1. **Treatment.** Pick from the priced treatments, or choose "Not sure yet" for advice.
2. **Date & time.** A calendar shows the next 60 days. Times run hourly from 9:00 am to
   8:00 pm, Fulshear (Central) time. Same-day times need at least 2 hours' notice, and past
   days and times can't be chosen.
3. **Details.** Name, mobile number, optional email, first visit yes/no, and optional notes
   (skin concerns, allergies, occasion).
4. **Review & confirm.** A summary with "Change" links and the price. The client ticks a box
   to confirm they understand it is a *request* that the spa confirms.

The client then gets a confirmation screen with a booking reference (e.g. `TB-0108-K7QX`),
an "Awaiting confirmation" status, and buttons to send the request, copy it, call, and
save the date to Google Calendar or Apple/Outlook (.ics).

Every "Book Now" button on the site (service cards, rituals, the Learn More dialog) opens the
booking with that treatment already selected.

**Where requests go.** By default nothing is sent to a server. The request is turned into
a ready-written text message (with the reference, treatment, price, date, time and client
details) addressed to **346-315-5575**. On phones the Messages app opens automatically;
on computers the client can copy the message or call.

To receive requests by email instead, create a form endpoint (for example Formspree)
and either set `formEndpoint` in the `CONFIG` block at the top of `assets/js/main.js`
or add `data-endpoint="https://…"` to `<form id="bookingForm">`. Each request then
arrives with its reference, date, time and price. If sending fails, the client falls back
to the text-message option.

**Changing opening days, times and closures.** Edit `CONFIG.booking` in `assets/js/main.js`:
`openDays` (0 = Sunday … 6 = Saturday), `closedDates` (holidays, e.g. `'2026-12-25'`),
`firstSlot` / `lastSlot` (earliest and latest start time), `slotMinutes`, `leadMinutes`
(same-day notice) and `windowDays` (how far ahead clients can book).

**What this cannot do without a booking system.** The calendar does not know which times are
already taken. The spa confirms each request by text or call. Live availability,
instant confirmation, deposits, and automatic reminders need a back end or a booking
platform (for example Square Appointments, Fresha or Vagaro). That is planned for the
next phase.

To change the text-message number, edit `smsNumber` / `smsDisplay` in `CONFIG`.

## Customer reviews

No reviews are shown and none have been invented. To show genuine reviews, add them
to the `REVIEWS` array at the top of `assets/js/main.js`:

```js
const REVIEWS = [
  { quote: 'Exact words from the client…', name: 'Client name', detail: 'HydraFacial' },
];
```

The "Kind Words" section appears automatically when the array has entries.

## Prices (from the owner)

| Treatment | Price | Where on the site |
|---|---|---|
| Tush Special Facial | $140 | Services (signature card) |
| HydraFacial | $150 | Services |
| Anti-Aging Facials | $120 | Services |
| Skin Tag Removal | $200 | Services |
| Body Scrub | $120 | Body & Bath Rituals |
| Body Polish | $150 | Body & Bath Rituals |
| Bridal Bath | $180 | Body & Bath Rituals |
| Glowing Bath | $200 | Body & Bath Rituals |
| Party Glow Bath | $220 | Body & Bath Rituals |

The flyer treatments that had no price (Deep Cleansing, Acne, Glowing, Deena Planning
and Whitening facials) were removed at the owner's request.

To change a price: in `index.html`, update the card's `data-price` and its
`service-card__price` / `ritual__price` text, the matching `<option>` in the
booking form, and the `"price"` in the JSON-LD block at the top.

## Business details (from the owner)

- Location: Fulshear, Texas (shown in the hero, contact section, footer and search data)
- Opening hours: 9:00 am – 10:00 pm (days not yet confirmed)
- Instagram: linked as https://www.instagram.com/tushbeautyspa_/ in the contact section and footer.
  **Tap it once to confirm it opens the right page**, and fix the URL in `index.html` if not.
- The spa focuses on Black and melanin-rich skin, and the copy reflects this.
  Client photos should be of her own clients, used with their permission.

## Accessibility & performance notes

- Keyboard accessible: skip link, visible focus, Esc closes menu/dialogs, arrow keys in the gallery.
- Respects "reduce motion": no intro, no smooth-scroll or parallax, and all content shows immediately.
- Works without JavaScript (content, phone links and navigation still work).
- Fonts and libraries are self-hosted. Images are lazy-loaded WebP with JPEG fallback.
- Once the site has a domain, add `<link rel="canonical" href="https://your-domain/">` and
  absolute URLs for `og:image` in `index.html`.
