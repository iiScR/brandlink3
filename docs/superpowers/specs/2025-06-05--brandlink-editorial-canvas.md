# BrandLink — The Editorial Canvas

**Date:** 2025-06-05  
**Skill:** brainstorming (obra/superpowers)  
**Status:** Approved

---

## 1. Vision & Concept

Transform BrandLink from "premium dark SaaS" to "editorial design studio." The site becomes a scroll-driven typographic experience where each section feels like a spread in a high-end design annual.

**Core moves:**
- Replace Inter as the display font with a distinctive editorial typeface (Bricolage Grotesque) for headlines, keeping Inter Variable for body.
- Establish a strict vertical rhythm based on the Framer spacing system, tightened for editorial density.
- Every section transition becomes intentional: the previous section exits as the next enters, with typography leading the choreography.
- Kinetic type on every major headline: split-by-line reveals, character stagger, and subtle scale/translate entrances tied to scroll position.
- No 3D. All depth comes from layered 2D motion, oversized type, and precise timing.

**Tech stack additions:**
- `split-type` for text splitting
- GSAP ScrollTrigger for scroll choreography
- `lenis` already present — integrate deeper with GSAP
- CSS custom properties for animation timing tokens

---

## 2. Typography System

**Display font:** `Bricolage Grotesque` (Google Fonts) — a variable grotesque with character, slightly irregular forms, and excellent negative tracking.

**Type scale:**
- `display-xxl`: 110px / -5.5px tracking / 0.85 line-height
- `display-xl`: 85px / -4.25px tracking
- `display-lg`: 62px / -3.1px tracking
- `display-md`: 32px / -1px tracking
- Body: Inter Variable 15px with `cv01`, `cv05`, `cv09`, `cv11`, `ss03`, `ss07`, `dlig`

**Kinetic type behavior:**
- Headlines split by line. Each line reveals from `y: 40px, opacity: 0` with a 0.08s stagger.
- Subheads split by word. Stagger: 0.04s.
- On scroll out, headlines translate `y: -30px` and reduce opacity.
- Hover on section titles: characters shift `y: -4px` with spring physics.

---

## 3. Spacing & Vertical Rhythm

**Base rhythm:** 5px grid
- `section-sm`: 64px
- `section-md`: 80px
- `section-lg`: 120px
- `section-xl`: 160px

**Spacing rules:**
- Hero: 160px top padding, 120px bottom.
- Major section breaks: 120px vertical padding.
- Between subsections: 64px.
- Card grids: 20px gaps.
- Headline-to-subhead: 16px.
- Subhead-to-content: 32px.
- Content-to-CTA: 48px.

**Grid:** max-width 1280px, 48px desktop gutters, 24px tablet, 16px mobile.

**Asymmetric moments:** Hero headline left-aligned with right-floating spotlight card; case study stats offset from main content.

---

## 4. Scroll Transitions Architecture

**Section-as-scene model:** Each major section is viewport-relative. As a scene enters, the previous scene performs a subtle exit.

**Transition patterns:**
- **Fade + slide:** Previous section fades to 0.7 opacity and slides `y: -40px`; next slides up from `y: 60px`.
- **Wipe reveal:** Full-width div with next section's surface color sweeps across.
- **Pin-and-reveal:** Section pins for 50vh while content animates in place.
- **Typography handoff:** One headline exits upward while next enters from below with scale shift.

**Implementation:**
- GSAP ScrollTrigger with `scrub: 1`
- `start: "top 80%"`, `end: "top 20%"`
- `anticipatePin: 1`
- Lenis integration: `ScrollTrigger.update` on Lenis scroll

---

## 5. Kinetic Type Implementation

**Library:** `split-type`

**Headline reveal:**
```js
gsap.fromTo(lines, 
  { y: 40, opacity: 0 },
  { y: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: "power3.out" }
);
```

**Scroll-linked type:**
- Headlines map `y` and `opacity` to scroll progress.
- On exit: blur slightly (`filter: blur(4px)`) and fade.

**Hover micro-interaction:**
- Characters lift `y: -4px` with `stagger: 0.02` and spring easing.
- Cursor becomes `text` on hover.

---

## 6. Section-by-Section Animation Plan

**Hero:**
- Eyebrow fade → headline line stagger → subhead word-by-word → CTAs scale from 0.95.
- Background: subtle CSS gradient mesh.
- Scroll-out: headline blurs and lifts.

**Marquee:**
- Velocity-based skew on scroll speed.

**Services:**
- Section header line split.
- Cards stagger from bottom.
- Hover: icon scales, card lifts, border brightens.

**Case Studies:**
- Pin section header.
- Project cards parallax `y`.
- Hover: title characters lift, view-project button slides up.

**Process:**
- Vertical connecting line draws on scroll.
- Step icons pulse on enter.
- Numbers count up.

**Testimonials:**
- Cards enter with rotateX flattening to 0.
- Stagger: 0.15s.

**About / Stats:**
- Numbers count up.
- Cards enter from alternating sides.

**CTA:**
- Wipe transition from previous section.
- Spotlight card scales 0.9 → 1.
- Email underline draw on hover.

**Footer:**
- Simple fade-in.

---

## 7. Performance & Accessibility

- GPU-only transforms (`transform`, `opacity`).
- `will-change` applied before, removed after.
- `prefers-reduced-motion` disables scroll-linked animations.
- `split-type` splits only in-view elements.
- Focus rings use `#0099ff`.

---

## 8. Implementation Phases

**Phase 1: Foundation**
- Install `split-type`, add Bricolage Grotesque
- Update typography tokens and spacing system
- Refactor container and section padding

**Phase 2: Kinetic Type**
- Reusable `SplitTextReveal` component
- Apply to all section headlines/subheads
- Hover lift effects

**Phase 3: Section Transitions**
- Scroll-triggered entrance/exit
- Pin-and-reveal
- Wipe transitions

**Phase 4: Polish**
- Marquee velocity skew
- Stat counters
- CTA underline draw
- Reduced motion fallbacks
