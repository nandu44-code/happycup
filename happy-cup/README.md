# Happy Cup — café website

A modern, editorial-style, multi-page café website built with Next.js App Router, TypeScript, and CSS. It intentionally excludes online ordering and table reservations.

## Pages
- `/` — Home
- `/menu` — Interactive category-based menu
- `/story` — Brand story and values
- `/gallery` — Café, food and atmosphere gallery
- `/visit` — Address, opening hours, contact and directions

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing
1. Replace the placeholder address, city, phone number, opening hours and Instagram handle on `src/app/visit/page.tsx`.
2. Replace sample menu names, descriptions and prices in `src/data/menu.ts` with the café's actual menu.
3. Replace the sample Unsplash photography with Happy Cup's own licensed photos. Images are currently loaded from `images.unsplash.com`.
4. Update the Google Maps and WhatsApp links with the café's actual destination and phone number.
5. Add the café's real reviews before enabling a testimonials section.

The site is responsive and uses remote Unsplash images. No ordering, checkout, booking, or reservation functionality is included.
