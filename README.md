# TEMPUS — Luxury Watches

An original rebuild from a video description: a reel by **Umair Web app developer**
showing a luxury-watch concept site called TEMPUS, with the headline
"EARLY IS A STYLE.", a brown-leather-strap watch with a blue dial, and a time
slider at the bottom of the hero. All code, copy and illustrations here were
written from scratch for this rebuild — no source code, images or assets were
copied from the video or any other site.

## What it is

A bilingual (English / Arabic, full RTL) demo storefront for luxury watches.
The signature interaction is a **time slider (00:00–24:00, default 06:00)** at
the bottom of the hero:

- Dragging or clicking the slider changes the **whole site's colour theme**
  with the time of day — dawn (peach, 05:00–08:00), morning/noon (cream,
  08:00–16:00), dusk (amber, 16:00–19:00), night (dark navy/brown,
  19:00–05:00) — with smooth CSS transitions across the hero, sections,
  cards and cart drawer.
- The slider shows the selected time (e.g. "06:00 AM") with a sun icon by
  day and a moon icon by night, plus quick-jump chips for each daypart.
- The hero watch's dial hands move to the selected time, as do the hands on
  every watch in the collection.
- The selected time is saved in `localStorage` and restored on reload.

## Features

- Sticky header: HOME / COLLECTION / STORY / MORE (dropdown), live search
  that filters the collection, cart button with badge, "Shop" button, and an
  EN/عربي language toggle.
- Hero: "EARLY IS A STYLE." headline, subcopy, and a large SVG watch (brown
  leather strap, blue dial) whose hands follow the slider.
- Watch collection: 6 watches (Meridian, Aurora, Nocturne, Solstice,
  Heritage, Dune), each drawn as an SVG watch in different strap/dial
  colours, with demo prices ($189–$890) and Add to cart.
- Cart drawer: line items, quantity +/-, remove, subtotal, and a demo
  checkout that shows a "demo order placed" confirmation. No payment.
- Craftsmanship / story section with stats, and a footer.
- Cart and selected time persist in `localStorage`.
- All visuals are CSS/SVG illustrations — no external images or photos.

## Demo data

This is a **demo store — no real orders or payments**. All watches, prices
and orders are demo data, labelled as such in the UI and footer.

## Run

```bash
npm run build   # tsc -b && vite build
npm run dev     # local dev server
npm run preview # serve the production build
```

Stack: React 19 + TypeScript + Vite + Tailwind CSS v4, `@phosphor-icons/react`.
