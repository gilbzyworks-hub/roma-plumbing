# 🏗️ Project Architecture

The canonical structure, packages, conventions, and workflow for the **cleaned** plumbing template.
A senior dev should be able to navigate and extend the project using only this document.

---

## Stack (post-cleanup)

- **Next.js 14** (App Router) · **React 18** · **TypeScript 5.5**
- **Tailwind CSS 3.4** (design tokens via `theme.extend`) + PostCSS + Autoprefixer
- **Framer Motion** (`motion`, imported as `motion/react`) — all animation
- **lucide-react** — the only icon library
- **geist** — self-hosted `GeistSans`/`GeistMono` via `next/font` (no layout shift)
- **react-hook-form** + **zod** + **@hookform/resolvers** — contact form + validation
- **sonner** — toasts

That's the entire runtime surface: **10 dependencies**. Add a package only when a component truly needs it.

---

## Folder structure

```
app/
  layout.tsx     # html/body, fonts, full metadata, viewport, LocalBusiness JSON-LD, <Providers>
  page.tsx       # Single-page composition — imports & orders all sections
  globals.css    # Design tokens (CSS vars) + base + .container / .section-pad + .btn-* / .card / labels
  sitemap.ts     # MetadataRoute.Sitemap
  robots.ts      # MetadataRoute.Robots
components/
  layout/        # Navigation.tsx (sticky header) · Footer.tsx
  sections/      # Hero, TrustBar, Services, Emergency, WhyUs, Process,
                 # BeforeAfter, Reviews, ServiceAreas, FAQ, Contact  (one file each)
  shared/        # CompareSlider · CoverageMap · LocationMap · FloatingCTA
constants/
  index.ts       # ALL content/data (COMPANY, NAV_ITEMS, SERVICES, REVIEWS, FAQS, SERVICE_AREAS, PROCESS_STEPS, …)
lib/
  animations.ts  # 4 motion exports: fadeUp, fadeRight, staggerChildren, defaultViewport
types/
  index.ts       # Service, Review, FAQ, ServiceArea, ProcessStep, Stat, NavItem, BadgeItem, …
providers/
  Providers.tsx  # Light Toaster only
public/          # favicon.svg, manifest.json  (⚠ add og-image.jpg, apple-touch-icon.png, favicon.ico)
docs/            # This documentation set
```

**Principle:** content (`constants/` + `types/`) is fully decoupled from presentation (`components/`).
Re-skinning for a new client = edit data + color tokens + images. **No client name is ever hardcoded in a
component** — it lives in `constants/COMPANY`.

> Removed in cleanup: `lib/utils.ts`, `hooks/` (see `CLEANUP_REPORT.md`).

---

## Reusable components

| Component | Location | Props / driver | Notes |
|---|---|---|---|
| `Navigation` | layout | `NAV_ITEMS`, `COMPANY` | Sticky 72px header; dark text always; one call button; 44px hamburger; mobile drawer. |
| `Footer` | layout | `COMPANY`, `SERVICES` | `.container` width; mobile bottom padding clears the floating CTA. |
| `FloatingCTA` | shared | `COMPANY` | Mobile sticky bar (Call 55% / Book 45%, safe-area) + dismissible desktop FAB. |
| `CompareSlider` | shared | `beforeSrc, afterSrc, beforeAlt, afterAlt, aspectRatio='16/11', priority=false` | Clip-path before/after; pointer + keyboard (`role="slider"`); skeleton + `onError` fallback; fixed aspect ratio (no CLS). |
| `CoverageMap` | shared | swap `HQ` + `CITIES` consts | Stylized SVG service-area map (rings, HQ pin, city dots, legend). No map SDK. |
| `LocationMap` | shared | `address` | Office map embed for the Contact section. |
| Section components | sections | none (read `constants/`) | Client-agnostic; reuse by editing data. |

---

## Data model (`types/index.ts`)

`Service` (`id, title, description, icon, image?, features[], emergency?`), `Review`, `FAQ`,
`ServiceArea`, `ProcessStep`, `Stat`, `NavItem`, `BadgeItem`, `ContactForm`. All section content is typed;
edit `constants/index.ts` to rebrand.

---

## Code conventions

- **`'use client'`** only where interactivity/motion is needed (sections using Framer Motion, forms,
  nav). Keep server components where possible.
- **Styling:** Tailwind utilities + the shared classes in `globals.css` (`.container`, `.section-pad`,
  `.btn-primary/.btn-emergency/.btn-secondary/.btn-ghost`, `.card`, `.section-label*`). Use design
  tokens (`brand`, `water`, `coral`, `surface`) — avoid one-off hex unless matching an existing token.
- **Icons:** `lucide-react` only; never emoji in product UI.
- **Animation:** import variants from `lib/animations.ts`; don't hand-roll durations. Signature easing
  `cubic-bezier(0.25,0.46,0.45,0.94)`; scroll reveals use `whileInView` + `defaultViewport`.
- **Images:** always `next/image` with a fixed aspect-ratio parent, responsive `sizes`, lazy by default
  (priority only the hero). Never raw `<img>`.
- **Phone links:** `href={`tel:+1${COMPANY.phoneRaw}`}`.
- **One container width** (`.container`, 1400px) everywhere.
- **TypeScript strict**; no `any` in data; props typed.

---

## Development workflow

```bash
npm install         # 10 + 9 packages
npm run dev         # http://localhost:3000
npm run lint        # eslint (next)
npm run typecheck   # tsc --noEmit
npm run build       # production build (must pass before deploy)
npm start           # serve the production build
```

- **Run ONE dev server** against `.next`. Two concurrent dev servers corrupt the build (“missing
  required error components”). If corrupted: `rm -rf .next` and restart.
- **Sharing a local preview:** `ngrok http 3000` (more reliable than localtunnel; first visit shows a
  one-time interstitial).
- **Per-client rebrand checklist:** update `constants/COMPANY` + content arrays → swap color tokens in
  `globals.css` + `tailwind.config.ts` → replace the image set (verify each image visually) → update
  metadata + JSON-LD in `app/layout.tsx` → add `public/` assets (og-image, icons) → run the launch
  checklist (`CHECKLIST.md`).

---

## Build profile (reference)

Static export of `/`, `/robots.txt`, `/sitemap.xml`, `/_not-found`. Home **First Load JS ≈ 193 kB**
(shared ≈ 87 kB). Keep this lean — adding heavy client deps regresses it.
