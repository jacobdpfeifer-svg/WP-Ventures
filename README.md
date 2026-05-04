# WP Ventures

Luxury short-term rental website for two private mountain residences in
Winter Park, Colorado. Designed to be **video-first**, performant, and
deeply minimalist — the properties do the talking.

## Stack

| Layer       | Choice                                           |
| ----------- | ------------------------------------------------ |
| Framework   | Next.js 15 (App Router, RSC, TypeScript)         |
| Styling     | Tailwind CSS 3 + custom design tokens            |
| Motion      | Framer Motion (scroll, parallax, microinteract.) |
| Icons       | Lucide                                           |
| Fonts       | Cormorant Garamond (serif) + Inter (sans)        |
| Performance | Lazy-loaded video, IntersectionObserver, CDN     |

## Run locally

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx               // root layout (fonts, nav, footer, SEO)
│  ├─ page.tsx                 // homepage (hero → showcase → availability → location → info)
│  ├─ properties/[slug]/page.tsx // dedicated property pages
│  ├─ not-found.tsx
│  └─ globals.css              // tokens, layered utilities
├─ components/
│  ├─ Navigation.tsx           // sticky nav with scroll glassmorphism
│  ├─ Hero.tsx                 // fullscreen video hero w/ parallax
│  ├─ PropertyShowcase.tsx     // alternating dual-property layout
│  ├─ LazyVideo.tsx            // IO-based lazy + tap-to-play (mobile)
│  ├─ Lightbox.tsx             // accessible image gallery
│  ├─ AvailabilityModule.tsx   // calendar + filter + booking summary
│  ├─ AmenityGrid.tsx          // icon-based amenities
│  ├─ LocationMap.tsx          // stylized topographic SVG map
│  ├─ GeneralInfo.tsx          // accordion (pricing, rules, parking, ski, contact)
│  ├─ Footer.tsx
│  └─ Logo.tsx
├─ data/
│  └─ properties.ts            // single source of truth (CMS-ready shape)
└─ lib/
   └─ utils.ts                 // cn(), formatters
```

## Design system

- **Palette:** charcoal / slate / deep navy / muted whites
- **Accent:** brushed-steel light (#A7BAD2) and bone (#F2EFE9)
- **Type:** clamp-based fluid display sizes, ultra-letterspaced eyebrows
- **Motion:** 0.22-1-0.36-1 ease, viewport-triggered fade-up, gentle parallax
- **Contrast:** AA+ across body and interactive elements

## Video handling

The `LazyVideo` component:
- Uses `IntersectionObserver` to defer the `<video>` mount entirely until ~200px before scroll
- Auto-plays muted in viewport on desktop; tap-to-play on mobile
- Falls back to a high-quality poster image while the file streams
- Supports `webm` + `mp4` source order for browser-native compression
- Mute toggle for any user-controlled audio

To add real walkthroughs:
1. Drop optimized `.mp4` (and optional `.webm`) into `public/videos/`
2. Reference them as `/videos/your-file.mp4` in `src/data/properties.ts`
3. (Recommended) put behind a CDN such as Mux, Cloudflare Stream, or Bunny

## Booking integration

`AvailabilityModule` is structured to be drop-in compatible with:
- **Hostaway** (recommended unified PMS)
- **Airbnb** (via Hostaway/Guesty connector)
- **Vrbo** (via Hostaway/Guesty connector)
- Direct bookings (via Stripe-backed checkout)

Replace the `unavailable` Set in `AvailabilityModule.tsx` with a real
availability fetch (RSC + `revalidate: 300` is ideal).

## Accessibility

- WCAG 2.1 AA color contrast
- Visible keyboard focus rings (`:focus-visible`)
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)
- All decorative SVG marked `aria-hidden`
- Lightbox is keyboard navigable (←/→/Esc)
- `prefers-reduced-motion` respected globally
- Skip-to-content link

## Performance notes

- All videos lazy by default, with IntersectionObserver gating mount + play
- Posters served via `next/image` with AVIF/WebP fallbacks
- `optimizePackageImports` enabled for `lucide-react` and `framer-motion`
- Fonts loaded via `next/font` (zero layout shift)

## Future expansion

- `src/data/properties.ts` is the CMS-ready content shape — port to Sanity / Contentful by replacing the static export
- Add `/journal` for a local-guide blog
- Add `/invest` for a future investor-facing page
- All sections built modularly, so adding a third property is a matter of adding one entry to `properties` array
# WP-Ventures
# WP-Ventures
