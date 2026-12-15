# RHK Photography

A photography portfolio website built with **Next.js (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Home** — full-bleed hero, approach statement, featured grid, and CTA.
- **Gallery** — category filtering (portrait / landscape / street / wedding) with a keyboard-navigable full-screen lightbox (←/→ to browse, Esc to close).
- **About** — bio, stats, and services.
- **Contact** — validated contact form with submit states (ready to wire to a backend).
- Responsive, dark editorial design with `next/image` optimization and per-page SEO metadata.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  layout.tsx        # Root layout: fonts, nav, footer, metadata
  page.tsx          # Home
  gallery/page.tsx  # Gallery
  about/page.tsx    # About
  contact/page.tsx  # Contact
components/          # Navbar, Footer, GalleryGrid, Lightbox, ContactForm
lib/photos.ts       # Photo data + categories
```

## Using your own photos

Images are placeholders from [picsum.photos](https://picsum.photos). To use your own:

1. Drop files into `public/gallery/` (e.g. `public/gallery/sunrise.jpg`).
2. Update `src` values in `lib/photos.ts` to `/gallery/sunrise.jpg` and set the
   correct `width`/`height`.
3. Remote hosts are allow-listed in `next.config.ts` under `images.remotePatterns`.

## Wiring up the contact form

`components/ContactForm.tsx` currently simulates submission. Replace the
`setTimeout` with a `POST` to an API route (`app/api/contact/route.ts`) or a
service like [Resend](https://resend.com) or [Formspree](https://formspree.io).

## Build

```bash
npm run build && npm start
```
