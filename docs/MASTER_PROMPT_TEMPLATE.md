# 🤖 Master Prompt Template — New Premium Plumbing Website

Paste the block below to an AI engineer (e.g. Claude Code) to generate a new client site that conforms to
our [`MASTER_PLUMBING_BLUEPRINT.md`](./MASTER_PLUMBING_BLUEPRINT.md). Fill the `{{VARIABLES}}` first.

---

## The Prompt

> You are a senior staff frontend engineer + creative director + CRO specialist. Build a **premium,
> high-conversion plumbing website** for **{{COMPANY_NAME}}** serving **{{PRIMARY_CITY}}** and
> **{{SERVICE_AREAS}}**.
>
> **Stack (lean — do not add anything else without cause):** Next.js 14 (App Router), TypeScript, Tailwind
> CSS, Framer Motion (`motion/react`), lucide-react (only icon lib), next/image, geist font,
> react-hook-form + zod + @hookform/resolvers, sonner. **No 3D, no GSAP, no smooth-scroll library, no
> Radix, no second icon library, no charting/table libs.**
>
> **Goal:** within 10 seconds a homeowner thinks *“professional, competent, I’d trust them in my home, I’m
> calling.”* Feel **expensive but not flashy** — Apple / Kohler / Stripe / Linear. **Never** cyberpunk,
> gaming, luxury-watch, abstract art, or floating 3D objects.
>
> **Architecture:** single-page app. All content lives in `constants/index.ts` (typed in `types/index.ts`)
> so the site rebrands by editing data + color tokens + images only. Never hardcode the company name in a
> component. Folder structure: `app/`, `components/{layout,sections,shared}`, `constants/`, `lib/`,
> `types/`, `providers/`, `public/`, `docs/`.
>
> **Section order:** Hero → Trust Bar → Services → Emergency → Why Us → Process → Before/After → Reviews →
> Service Areas → FAQ → Contact → Footer, plus a sticky header and a floating CTA. Alternate light/dark
> section backgrounds. Every section ends with a CTA.
>
> **Design system:** one container width (1400px) for header/sections/footer; section padding
> `clamp(80px,8vw,140px)`; type scale `.text-display/.text-headline/.text-subhead`; brand palette Deep
> Plumbing Blue + water-blue accent + **coral reserved for emergency**; body text `#475569`, line-height
> 1.65–1.7; radius 10 (buttons) / 18 (cards); buttons `.btn-emergency` (coral, dominant) + `.btn-primary`
> + `.btn-secondary`; Framer Motion easing `cubic-bezier(0.25,0.46,0.45,0.94)`, scroll reveals
> `whileInView` + `{once:true,margin:'-80px'}`. Respect `prefers-reduced-motion`.
>
> **Header:** sticky, 72px, dark text always, one prominent “Call {{PHONE}}” button at every breakpoint,
> 24/7 badge, 44px hamburger + mobile drawer. **Hero:** ~92svh split panel with real plumbing photography
> (no 3D), dual CTA, Google rating, trust-badge grid.
>
> **Images:** `next/image` with fixed aspect-ratio container + `object-cover` + responsive `sizes`; AVIF/
> WebP; hero `priority` only, everything else lazy; skeleton placeholder + `onError` fallback;
> `next.config` `images.formats=['image/avif','image/webp']`, `minimumCacheTTL`, `remotePatterns`. **Use
> only premium photos that instantly read as plumbing** (modern baths/kitchens, running water, faucets,
> vanities, copper piping, mechanical rooms, plumbers working). **Never** tools/drill-bits/toolboxes,
> electronics, welders, electricians, insulation, blueprints, skincare, living/dining rooms, generic
> construction, blurry stock, or “industrial pipe rooms.” **Verify every image visually before using it.**
> Before/After uses an interactive `CompareSlider` (clip-path, pointer+keyboard, fixed aspect ratio) with
> matched same-type pairs.
>
> **SEO:** full Metadata API (title template, description w/ phone+city, OG 1200×630, Twitter, canonical),
> `Plumber`/LocalBusiness JSON-LD (NAP, geo, hours, rating, areaServed, hasOfferCatalog), FAQPage JSON-LD,
> `sitemap.ts`, `robots.ts`, semantic HTML, single H1, descriptive alts.
>
> **Performance/A11y:** zero CLS (aspect-ratio media, next/font), LCP<2.5s (hero priority), INP<200ms
> (lean JS), keyboard + ARIA + AA contrast + 44px targets + reduced-motion.
>
> **Mobile:** designed not shrunk; safe-area insets on fixed top/bottom UI; sticky CTA Call 55% / Book 45%;
> footer padded so the CTA never covers content; no horizontal scroll at any width.
>
> Verify before finishing: `npm run lint`, `npm run typecheck`, `npm run build` all pass; manually check
> 320→1920. Then complete the launch checklist in `docs/CHECKLIST.md`.

---

## Variables to fill

| Variable | Example |
|---|---|
| `{{COMPANY_NAME}}` / short name | Roma Plumbing Limited / Roma Plumbing |
| `{{PHONE}}` (display + raw) | (647) 313-1782 / 6473131782 |
| `{{EMAIL}}`, address (+ Google Maps URL) | info@…, 200 Edgeley Blvd, Concord, ON |
| `{{PRIMARY_CITY}}` / `{{SERVICE_AREAS}}` | Vaughan / Concord, Woodbridge, Markham, … |
| Hours, founding year, Google rating + review count | 24/7; 2009; 4.0/5, 4 reviews |
| Brand color | Deep Plumbing Blue `#2563EB` (default) |
| Image set | curated + **visually verified** premium plumbing photos |

## Per-client change surface (only these)
`constants/COMPANY` + content arrays · color tokens in `globals.css` + `tailwind.config.ts` · the image
set · metadata + JSON-LD in `app/layout.tsx` · `public/` assets (og-image, icons). Everything else is the
reusable system.
