# HEBRA — Premium Digital Creative Studio

> Design · Experience · Impact

A cinematic, dark-luxury agency website for **HEBRA**, built as an immersive
single-page experience. Monochrome art direction inspired by the studio's
Vitruvian identity, sacred geometry, and classical proportion.

Live experience highlights: a cinematic preloader, a WebGL hero (a floating
chrome crystal that reacts to the cursor), Lenis smooth scroll, GSAP + ScrollTrigger
motion, a magnetic custom cursor, and reveal-driven storytelling across every section.

---

## Tech Stack

| Concern            | Choice                                             |
| ------------------ | -------------------------------------------------- |
| Framework          | **Next.js 14** (App Router) + **TypeScript**       |
| Styling            | **Tailwind CSS** with a bespoke design-token system|
| 3D / WebGL         | **React Three Fiber** + **drei** + **three**       |
| Motion             | **GSAP** + **ScrollTrigger**, **Framer Motion**    |
| Smooth scroll      | **Lenis** (synced to the GSAP ticker)              |
| Fonts              | Marcellus (display) · Inter (UI) via `next/font`   |

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

### Production

```bash
npm run build
npm run start
```

## Design System

Defined in `tailwind.config.ts` and `src/app/globals.css`.

- **Palette** — `#0B0B0B → #FFFFFF` (obsidian, carbon, graphite, surface, bone, pure).
  No saturated colour; separation is created with light, not borders.
- **Type scale** — fluid `display-*` steps clamped for every breakpoint.
- **Motion** — expo / power easing curves; timings scaled by element size.
- **Radius** — cards `24px`, small `18px`, buttons full-round.

## Structure

```
src/
├── app/                  # layout (SEO + JSON-LD), page, 404, globals
├── components/
│   ├── hero/             # Hero + R3F HeroScene
│   ├── sections/         # About, Services, Work, Industries, Stats,
│   │                     # Process, Testimonials, Pricing, FAQ, Contact
│   ├── ui/               # Button, Magnetic, Reveal, RevealText
│   ├── Preloader · Cursor · SmoothScroll · Navbar · Footer · Atmosphere
│   └── Wordmark · VitruvianMark
└── lib/data.ts           # all content & copy
```

## Accessibility & Performance

- Full `prefers-reduced-motion` support — animations and grain collapse gracefully.
- Semantic landmarks, ARIA labels, visible keyboard focus states.
- 3D scene is code-split (`ssr: false`), DPR-capped, and uses a self-contained
  lighting environment (no external HDR fetch).
- Metadata, Open Graph, Twitter cards, and Organization JSON-LD included.

---

© HEBRA Studio. Concept build. All project names are illustrative.
