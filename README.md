# WIN Tuition Centre — Single-Page Landing Website

A modern, responsive, fully scrollable single-page website for **WIN Tuition Centre, Nagercoil**, built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Single-page scrollable architecture** (no multi-page routes) with smooth anchor navigation and `scroll-margin-top` offset for the sticky navbar.
- **IntersectionObserver active nav highlighting** with an animated shared indicator pill.
- **Responsive mobile hamburger menu** with smooth drawer animation.
- **Sections included**:
  1. Hero (`#home`) — Dark navy backdrop, yellow highlights, dual CTAs, visual frame, and Framer Motion entrances.
  2. About (`#about`) — Split layout with Introduction, Vision, Mission, and Teaching Philosophy.
  3. Courses (`#courses`) — Mathematics, English, Tamil, Science, and Other Subjects with one-click enquiry pre-selection.
  4. Why Choose WIN (`#why-win`) — Six student-focused feature cards.
  5. Gallery (`#gallery`) — Responsive sample photo gallery with interactive lightbox modal (keyboard arrows & Escape supported).
  6. Admission & Contact (`#contact`) — Validated enquiry form, WhatsApp quick-send option, centre contact details, and embedded Google Map of Nagercoil.
  7. Footer — Branding, quick anchor links, contact details, and social media icons.
- **Floating actions**: Floating WhatsApp chat button and smooth Back-to-Top button.
- **Strict theme palette**: `#071B3A`, `#102B55`, `#132E55`, `#FACC15`, `#EAB308`, `#FFFFFF`, `#CBD5E1`.

## Customization

All editable site details — phone number, WhatsApp digits, email, street address, timings, social links, map URL, and replaceable sample photographs — live in one file:

- `src/data/siteData.js`

> Note: Gallery, hero, and about photographs are **sample educational stock photos** for preview purposes only and do not depict the actual WIN Tuition Centre premises or students. Replace their URLs with authentic photos in `src/data/siteData.js` before publishing.

## Getting Started

1. Install **Node.js (LTS)** if not already installed: https://nodejs.org/
2. Run:

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```
