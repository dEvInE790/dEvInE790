# Tush Beauty Spa Houston — Website

A luxury single-page website for Tush Beauty Spa Houston. Plain HTML/CSS/JS with
no build step: open `index.html` or upload this folder as-is to any static host
(GitHub Pages, Netlify, Cloudflare Pages, etc.).

## What's here

```
index.html                 All page content (SEO-friendly, works without JavaScript)
assets/css/main.css        Design system + all styling
assets/js/main.js          Motion, navigation, dialogs, gallery, enquiry form
assets/vendor/             GSAP + ScrollTrigger (animation), Lenis (smooth scroll) — self-hosted
assets/fonts/              Cormorant Garamond, Pinyon Script, Jost (self-hosted woff2)
assets/img/                Optimised photos (WebP + JPEG), favicon, social share image
```

## Sections

Cinematic intro → Hero → Services (7 treatments, each with a Learn More dialog and
Book Now) → About → The Spa Experience gallery (with lightbox) → How booking works →
Booking & Contact (clickable phone numbers + enquiry form) → Footer. A sticky
Call / Book Now bar appears on phones.

## Before publishing — please check

1. **"Deena Planning"** is shown exactly as written on the spa's flyer. Confirm the
   exact service name with the business. Search `Deena Planning` in `index.html`:
   it appears in the service card, the form dropdown and the JSON-LD block.
2. **Service descriptions** are written to avoid prices and medical claims. Have the
   business review them.
3. **Photos.** Every photograph on the site is a crop of the spa's own treatment-room
   photo. No stock photos are used. Service cards use original gold line-art instead
   of photos. To add real treatment photos later, put an image inside a card's
   `.service-card__media`:
   `<img class="service-card__photo" src="assets/img/hydrafacial.webp" alt="…" loading="lazy">`
   (higher-resolution originals of the room photo would also sharpen the gallery).

## Enquiry form — where enquiries go

By default the form does **not** send anything to a server. When a visitor submits,
it builds a ready-written text message and opens their phone's Messages app,
addressed to **346-315-5575**. On a computer, it shows the message with Copy and
Call buttons. The note under the form explains this to visitors.

To receive enquiries by email instead, create a form endpoint (for example Formspree)
and either set `formEndpoint` in the `CONFIG` block at the top of `assets/js/main.js`
or add `data-endpoint="https://…"` to the `<form id="enquiryForm">`. The note under the
form updates automatically, and if sending fails, the visitor falls back to the text
message option.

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

Deep Cleansing, Acne, Glowing, Deena Planning and Whitening facials were on the
flyer but not on the price list. They are still shown, without a price ("call for
pricing"). Confirm whether they're still offered, and their prices.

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
