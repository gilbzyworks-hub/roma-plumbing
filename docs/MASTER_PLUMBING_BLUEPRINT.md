# 🛠️ Master Plumbing Website Blueprint & Agency SOP

> The permanent internal standard for building **premium, high-converting plumbing (and local-service)
> websites**. Generated from the **cleaned** Roma Plumbing codebase. Companion docs:
> [`PROJECT_ARCHITECTURE.md`](./PROJECT_ARCHITECTURE.md) ·
> [`MASTER_PROMPT_TEMPLATE.md`](./MASTER_PROMPT_TEMPLATE.md) ·
> [`LESSONS_LEARNED.md`](./LESSONS_LEARNED.md) · [`CHECKLIST.md`](./CHECKLIST.md) ·
> [`CLEANUP_REPORT.md`](./CLEANUP_REPORT.md).

---

## 1. Project Philosophy

Priority-ordered, non-negotiable:

1. **Trust-first, for homeowners — not designers.** Within 10 seconds a visitor must think: *“professional,
   competent, I’d trust them in my home, I’m calling.”*
2. **Premium, not flashy.** Restraint, whitespace, real photography, calm motion. References: **Apple,
   Kohler, Moen, Delta, Stripe, Linear.** Banned: cyberpunk, gaming, luxury-watch, abstract art, floating
   3D/chrome objects.
3. **Conversion-first.** The phone number is the product. Multiple call paths; emergency framing; a CTA
   ends every section.
4. **Mobile-first — designed, not shrunk.** Each breakpoint is intentionally laid out.
5. **Performance-first.** Zero CLS, fast LCP, lean bundle. Speed is a trust signal.
6. **SEO / Local-SEO first.** Schema, metadata, semantic HTML, sitemap.
7. **Data-driven & reusable.** All content in `constants/`; components client-agnostic. Rebrand = data +
   tokens + images.
8. **Accessibility is part of premium.** Keyboard, contrast, reduced-motion, 44px targets.

---

## 2. Technology Stack

10 runtime deps, 9 dev. See [`PROJECT_ARCHITECTURE.md`](./PROJECT_ARCHITECTURE.md#stack-post-cleanup) for
the table and rationale. Summary: Next 14 App Router + React 18 + TS 5.5 + Tailwind 3.4 + Framer Motion
(`motion/react`) + lucide-react + geist + react-hook-form/zod/@hookform/resolvers + sonner. **Start lean;
no 3D, no second icon lib, no smooth-scroll lib.**

---

## 3. Folder Architecture & File Structure

See [`PROJECT_ARCHITECTURE.md`](./PROJECT_ARCHITECTURE.md#folder-structure). Key idea: `constants/` +
`types/` (content) ↔ `components/sections|layout|shared/` (presentation). Single-page app composed in
`app/page.tsx`.

---

## 4. Design System (`app/globals.css` + `tailwind.config.ts`)

### Color (semantic)
| Role | Token / hex |
|---|---|
| Brand (Deep Plumbing Blue) | `brand.50 #EFF6FF` → `500 #2563EB` → `700 #1B3A6B` → `950 #04101F` |
| Water accent | `water.500 #0EA5E9`, `400 #38BDF8`, `100 #E0F2FE` |
| Emergency (reserved) | `coral.500 #E5493A` (+400/600/700) — emergency CTAs / call button only |
| Surface | `0 #FFFFFF`, `50 #F7F9FC`, `100 #EEF2F7`, `200 #E2E8F0`, `300 #CBD5E1` |
| Text | `#0F172A` head · `#374151` strong · **`#475569` body (preferred)** · `#6B7280` muted · `#94A3B8` subtle |
| Success | `green.500 #10B981` |

No black-and-gold. One warm emergency red, otherwise blue + white + slate.

### Typography (utility classes)
- `.text-display` `clamp(2.4rem,5.5vw,5.25rem)` / 800 / lh 1.05 — hero only
- `.text-headline` `clamp(2rem,3.5vw,3.25rem)` / 800 — section H2s
- `.text-subhead` `clamp(1.125rem,1.8vw,1.5rem)` / 600
- Body Geist Sans, **line-height 1.65–1.7**, color `#475569`
- Eyebrows: 0.6875rem / 700 / uppercase / 0.12em (`.section-label*`)

### Spacing (8-pt friendly)
- `--section-pad: clamp(80px,8vw,140px)` → `.section-pad`. Card padding 28–40px. Grid `gap-6 lg:gap-8`.
- Snap to 4/8px.

### Containers — ONE width
- `.container` = `max-width 1400px`, padding `clamp(20px,3vw,60px)`. Used by **header, every section, footer**.
  (`.container-wide` 1600 is deprecated.)

### Radius / shadow
- Radius: buttons 10 · cards/panels 18 · pills 9999 · chips 10–14.
- Card resting: `0 1px 2px rgba(15,23,42,.04), 0 10px 28px rgba(15,23,42,.05)`.
- Card hover: `0 20px 52px rgba(15,23,42,.12)` + `translateY(-4px)` + border `brand.200`.

### Buttons
`.btn-primary` (blue gradient) · `.btn-emergency` (solid coral, the CTA) · `.btn-secondary` (white+border)
· `.btn-ghost` / `.btn-ghost-white`. ~13–14px × 28px, 0.9375rem, 600–700, `nowrap`, ≥44px height on touch.

### Motion tokens (`lib/animations.ts`)
Easing `cubic-bezier(0.25,0.46,0.45,0.94)`. Entrance 0.6–0.8s; micro ≤0.35s. Stagger 0.06–0.1.
Scroll viewport `{ once:true, margin:'-80px' }`. Exports: `fadeUp`, `fadeRight`, `staggerChildren`,
`defaultViewport`.

### Breakpoints (Tailwind)
`sm 640 · md 768 · lg 1024 · xl 1280`. Services `1/md2/lg3`; process `1/md2/xl4`; two-col sections → one col below `lg`.

---

## 5. Header Rules (`Navigation.tsx`)

Sticky, fixed, `.container`, **72px**. Transparent at top → frosted white on `scrollY>60` (blur + hairline
+ shadow). **Text always dark.** Logo never wraps. Desktop pill nav with active-section highlight
(IntersectionObserver `-30% 0 -60% 0`). **One** prominent call button (`.btn-emergency`, shows the number)
at every breakpoint. 24/7 emergency badge (md+). Mobile: **44×44 hamburger**, slide-in drawer (spring),
backdrop blur, scroll lock, staggered links, bottom CTAs. Respect safe-area in standalone/PWA.

---

## 6. Hero Rules (`Hero.tsx`)

**~92svh.** Split panel: content left (~52%, white) + cinematic **photography** right (~48%) with stats
overlay. Mobile: image stacks on top, content below (no nav spacer). **Real plumbing photography only —
no 3D/abstract.** Above the fold: eyebrow, `.text-display` headline (one gradient accent word), one-line
subhead, Google rating, **dual CTA** (emergency Call dominant + Free Estimate), **trust-badge grid**
(Licensed/Insured/24-7/Family/Response/Warranty — labels wrap, never `nowrap`). Headline clamp floor small
enough for 320px.

---

## 7. Section Library & CTA System

Order: **Hero → TrustBar → Services → Emergency → WhyUs → Process → BeforeAfter → Reviews → ServiceAreas →
FAQ → Contact → Footer** + sticky header + `FloatingCTA`. Alternate backgrounds white ↔ `#F7F9FC` ↔ dark
`#0A1A35`. Each section: eyebrow → H2 → support line → content grid → **closing CTA**.

**CTA system:** Call (`tel:`) in header (always), hero, floating bar/FAB, emergency, why-us, FAQ, contact,
footer. Two paths everywhere: **Call** (coral, dominant) + **Free Estimate / Book**. Mobile sticky bar
Call 55% / Book 45%. (Full section table in the previous SOP; layouts unchanged.)

---

## 8. Image Optimization & Stock Photography

**The most error-prone area — follow exactly.**
- `next/image` only. Config serves **AVIF/WebP** (verified ~4.5 KB AVIF). `minimumCacheTTL` = 1 year.
  `remotePatterns` allow-lists the host (`images.unsplash.com`).
- **Fixed aspect-ratio** container (`style={{aspectRatio:'16/10'}}`) + `fill` + `object-cover` → zero CLS,
  never stretched. Responsive `sizes` (e.g. `(max-width:767px) 100vw,(max-width:1023px) 50vw,33vw`).
  `quality` 78 cards / 90 hero. **Hero `priority` (only the hero); everything else lazy.**
- **Skeleton** behind each image, faded on `onLoad`; **`onError` fallback** to a verified image.
- **Every image must instantly read as plumbing**: modern baths/kitchens, running water, premium faucets,
  vanities/sinks, copper piping, mechanical rooms, plumbers at work.
- **NEVER:** tools/wrenches/**drill bits**/toolboxes, electronics, welders, electricians, insulation,
  blueprints, skincare, living/dining rooms, generic construction, blurry/low-res, “random industrial pipe
  rooms.”
- **Always download and look at every image before shipping.** A 200 response says nothing about subject.
- **Before/After:** matched same-type pairs, matched lighting; “before” may be plainer but must be a real
  room of that type — never tools.

---

## 9. Before/After Implementation (`CompareSlider.tsx`)

Project tab switcher + interactive drag slider. Both images full-bleed, revealed via **`clip-path`** (never
squashed). Pointer drag + keyboard (`role="slider"`, arrow keys, `aria-valuenow/min/max`). Fixed aspect
ratio (no CLS), skeleton, `onError` fallback, lazy. Detail card with ≤3 highlights beside it.

---

## 10. Mobile-First Guidelines

Header ≤76px, one call button, 44×44 hamburger, drawer with scroll lock. **`FloatingCTA`** respects
`env(safe-area-inset-bottom)`, Call 55% / Book 45%; footer gets matching bottom padding so nothing is
covered. Cards stack 1-col, equal spacing, no clipped shadows/overflow. Touch targets ≥44. Dynamic
Island / home-indicator safe. `body{overflow-x:hidden}` safety net.

---

## 11. Desktop Guidelines

One 1400px container (perfect alignment), `.section-pad` rhythm, hero 52/48 vertically centered, 3-up card
grids `gap-8` equal heights, purposeful whitespace, compact 72px header.

---

## 12. Responsive Breakpoints / QA

Design (don’t shrink) and verify at **320, 360, 375, 390, 414/430, 768, 820, 1024, 1280, 1440, 1728,
1920**. At every width: no overflow / horizontal scroll / clipped shadows / overlap / layout shift /
stretched images / inconsistent padding. Fixed aspect-ratio media everywhere.

---

## 13. Animation Standards

Entrance `fadeUp`/`staggerChildren` + `whileInView` + `defaultViewport`. Hover: card lift, button
`scale 1.02`/tap `0.97`, image zoom `1.06`, CTA arrow nudge. Accordion/slider animate `height` with
`AnimatePresence`. Signature easing everywhere. **Respect `prefers-reduced-motion`** (globals disables
animations). Transform/opacity only; 60fps; no heavy parallax; no smooth-scroll library.

---

## 14. SEO Strategy & Metadata

`app/layout.tsx` Metadata API: title default + `%s` template, rich description (phone + city + services),
keywords, robots (+ googleBot max-image-preview:large), Open Graph (`en_CA`, 1200×630 `og-image.jpg`),
Twitter `summary_large_image`, canonical, category; `viewport` (themeColor, width, initialScale).
**JSON-LD:** `Plumber`/LocalBusiness (NAP, geo, hours, priceRange, aggregateRating, `areaServed[]`,
`hasOfferCatalog`) in layout + **FAQPage** from FAQ data. `app/sitemap.ts` + `app/robots.ts`.

### Local SEO
City names in copy, `areaServed`, per-area content, Google Maps links, consistent NAP, Google Business
alignment. Scale path: `/services/[slug]` + `/[city]` pages reusing section components.

---

## 15. Accessibility

Semantic landmarks + single H1 + section `id`s. ARIA on icon/call buttons (`aria-label`), menu/accordion
(`aria-expanded`), slider (`role="slider"` + values). Full keyboard operability + visible focus rings; no
traps; scroll-lock restore. AA contrast (body `#475569`+); scrims over imagery. Reduced-motion. Targets ≥44.
No color-only meaning.

---

## 16. Performance & Core Web Vitals

Targets: **LCP < 2.5s, CLS ≈ 0, INP < 200ms.** CLS: aspect-ratio media + `next/font` Geist + reserved
space. LCP: hero `priority`, AVIF/WebP, right `sizes`. Lazy below the fold; `dynamic()` for heavy optional
widgets. Lean bundle (10 deps; no 3D/charts/smooth-scroll). `compiler.removeConsole` in prod. Long image
cache TTL. Build profile: home First Load JS ≈ 193 kB — keep it there.

---

## 17. Conversion Optimization

Phone everywhere; emergency/24-7 framing + response-time promise; trust stack (licensed/insured/years/
family/warranty/rating); proof (Before/After, testimonials, process); a CTA closes every section; Call is
always the dominant coral action; sticky mobile bar + dismissible desktop FAB.

---

## 18. Component Architecture & Code Conventions

See [`PROJECT_ARCHITECTURE.md`](./PROJECT_ARCHITECTURE.md#code-conventions). Highlights: `'use client'`
only where needed; Tailwind + shared classes + tokens; lucide only; import motion variants from
`lib/animations.ts`; `next/image` with aspect-ratio always; no hardcoded client name (data in
`constants/`); TS strict.

---

## 19. Development Workflow & Deployment

See [`PROJECT_ARCHITECTURE.md`](./PROJECT_ARCHITECTURE.md#development-workflow). One dev server on `.next`;
`rm -rf .next` to recover from corruption; `ngrok http 3000` to share. Per-client rebrand: data → tokens →
images (verify each) → metadata/JSON-LD → `public/` assets → run `CHECKLIST.md`. Deploy: `npm run build`
must pass; set production domain in metadata/sitemap/robots; add `public/` assets; verify CWV.

---

## 20. Lessons Learned

See [`LESSONS_LEARNED.md`](./LESSONS_LEARNED.md) — every correction from build + the cleanup.

---

## 21–25. Checklists

See [`CHECKLIST.md`](./CHECKLIST.md) — production, QA, performance, deployment, and per-breakpoint checklists.

---

*Source of truth. Update whenever a new lesson lands.*
