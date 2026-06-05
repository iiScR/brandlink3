# BrandLink — Premium Digital Agency

## Project Overview

A flagship marketing site for BrandLink, a premium digital agency. The design follows a Framer-inspired dark-canvas system: near-black surfaces, oversized white display type with aggressive negative tracking, and vibrant gradient spotlight cards as signature atmosphere tiles.

## Design System

Based on `DESIGN.md` — a confident dark-canvas builder marketing system.

### Colors
- **Canvas**: `#090909` — near-black page background
- **Surface 1**: `#141414` — cards, secondary buttons, mockup tiles
- **Surface 2**: `#1c1c1c` — featured cards, selected states
- **Hairline**: `#262626` — borders, dividers
- **Ink**: `#ffffff` — primary text
- **Ink Muted**: `#999999` — secondary text
- **Accent Blue**: `#0099ff` — reserved exclusively for hyperlinks, focus rings, and selection states. Never used as a brand fill or button background.
- **Spotlight Gradients**:
  - Violet: `#6a4cf5` → `#4a2fd0`
  - Magenta: `#d44df0` → `#a020b8`
  - Orange: `#ff7a3d` → `#e05a20`
  - Coral: `#ff5577` → `#d93a5a`

### Typography
- **Font Family**: Inter Variable (body + display substitute)
- **OpenType Features**: `cv01`, `cv05`, `cv09`, `cv11`, `ss03`, `ss07`, `dlig`
- **Display XXL**: 110px / -5.5px tracking / 0.85 line-height
- **Display XL**: 85px / -4.25px tracking / 0.95 line-height
- **Display LG**: 62px / -3.1px tracking / 1.0 line-height
- **Display MD**: 32px / -1.0px tracking / 1.13 line-height
- **Body**: 15px / -0.15px tracking / 1.30 line-height
- **Body LG**: 18px / -0.18px tracking / 1.30 line-height
- **Caption**: 13px / -0.13px tracking / 1.20 line-height

### Components
- **Primary Button**: White pill (`bg-white`, `text-black`), `rounded-full`, padding `10px 15px`
- **Secondary Button**: Charcoal pill (`bg-[#141414]`, `text-white`), `rounded-full`
- **Card Base**: `bg-[#141414]`, `rounded-[20px]`, padding `24px`, border `1px solid #262626`
- **Spotlight Card**: Vibrant gradient background, `rounded-[30px]`, acts as atmospheric showcase tile

### Principles
- Dark canvas only — no light-mode sections
- Binary text hierarchy: white (`ink`) or muted gray (`ink-muted`)
- All CTAs are pills; no square or ghost buttons
- Gradient spotlight cards are individual tiles, not section backgrounds
- Blue accent is a signal color only — never a surface or decorative fill

## Tech Stack

- **Framework**: Next.js 15 (App Router, Static Export)
- **UI**: React 19, TypeScript, Tailwind CSS v4, shadcn/ui
- **Animations**: Framer Motion, GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis
- **State**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Icons**: Lucide React
- **Utilities**: CVA, Tailwind Merge, clsx

## Architecture

```
src/
  app/
    layout.tsx          # Root layout with Inter Variable font
    page.tsx            # Main landing page composition
    globals.css         # Design tokens, typography, component utilities
  components/
    navigation.tsx      # Fixed top nav (56px, dark canvas)
    scroll-progress.tsx # Blue accent scroll progress bar
    text-scramble.tsx   # Text scramble reveal effect
    sections/
      hero.tsx          # Display-xxl headline + spotlight card
      marquee.tsx       # Infinite scrolling brand names
      services.tsx      # 6-card services grid
      case-studies.tsx  # 3 project showcases with spotlight previews
      process.tsx       # 4-step process timeline
      testimonials.tsx  # 3 testimonial cards
      about.tsx         # Stats with animated counters
      cta.tsx           # Final call-to-action + spotlight card
      footer.tsx        # Site footer
  hooks/
    use-scroll-animation.ts  # GSAP ScrollTrigger wrapper
    use-mouse-position.ts    # Throttled mouse position tracker
  components/providers/
    smooth-scroll.tsx        # Lenis smooth scroll provider
```

## Development

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Static files served from `out/` directory
```

## Deployment

The project is configured for static export (`output: 'export'`). Deploy the `out/` directory to any static hosting provider.
