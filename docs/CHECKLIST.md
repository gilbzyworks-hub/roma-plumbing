# ✅ Production Checklist — Premium Plumbing Website

Ship nothing until every box is checked. Grouped by discipline.

## Design system
- [ ] Brand tokens set in `globals.css` **and** `tailwind.config.ts`.
- [ ] Coral used **only** for emergency/urgency.
- [ ] Type scale (`.text-display/.text-headline/.text-subhead`) used consistently.
- [ ] One container width (1400px) on header, sections, footer.
- [ ] `.section-pad` rhythm on every section.
- [ ] Radii consistent (buttons 10 / cards 18 / pills full).
- [ ] Card resting + hover shadows consistent.
- [ ] `.btn-*` used everywhere (no ad-hoc buttons).
- [ ] Spacing on a 4/8px system.
- [ ] Light/dark section backgrounds alternate intentionally.

## Header
- [ ] Sticky, 72px, `.container`, **dark text always**.
- [ ] Scroll → frosted white with hairline + shadow.
- [ ] Logo never wraps.
- [ ] Active-section highlight (IntersectionObserver).
- [ ] **One** prominent call button at every breakpoint.
- [ ] 24/7 emergency badge (md+).
- [ ] Hamburger 44×44 + drawer (scroll lock, staggered links, bottom CTAs).
- [ ] Safe-area respected (standalone/PWA).

## Hero
- [ ] ~92svh; no excess whitespace.
- [ ] Real plumbing photography; **no 3D/abstract**.
- [ ] Headline + subhead + Google rating + dual CTA above the fold.
- [ ] Trust-badge grid (labels wrap; no nowrap overflow).
- [ ] Hero image `priority` (LCP).
- [ ] Mobile: image stacks above content; no dead nav spacer.
- [ ] Headline clamp floor avoids 320px overflow.

## Sections
- [ ] Section order matches the blueprint.
- [ ] Each section: eyebrow → H2 → support → content → CTA.
- [ ] TrustBar under hero.
- [ ] Services: 3/2/1 grid, image cards, **≤4 bullets**, equal heights.
- [ ] Emergency section w/ response-time messaging + call.
- [ ] Why-Us reasons use lucide icons (no emoji).
- [ ] Process: 4 steps, lucide icons, durations.
- [ ] Before/After: interactive slider + matched real pairs.
- [ ] Reviews: featured + supporting, Google rating, verified.
- [ ] Service Areas: coverage map + grouped city chips + office.
- [ ] FAQ accordion + FAQPage JSON-LD.
- [ ] Contact: validated form + emergency card + hours + map.
- [ ] Footer: banner + links + areas + contact + legal.

## Images
- [ ] **Every image visually verified** (downloaded & looked at).
- [ ] Every image clearly communicates plumbing.
- [ ] No tools/bits/electronics/welders/insulation/blueprints/skincare/living-or-dining/generic-construction.
- [ ] No blurry/low-res images.
- [ ] Before/After pairs same type + matched lighting (no tools as “before”).
- [ ] `next/image` everywhere (no raw `<img>`).
- [ ] Fixed aspect-ratio containers (no fixed-px distortion).
- [ ] `object-cover`; nothing stretched/squashed.
- [ ] Responsive `sizes` on every image.
- [ ] Lazy below the fold; **priority only** the hero.
- [ ] AVIF/WebP confirmed serving.
- [ ] `minimumCacheTTL` + `remotePatterns` configured.
- [ ] Skeleton/placeholder while loading; `onError` fallback.
- [ ] `public/`: **og-image.jpg (1200×630), apple-touch-icon.png, favicon.ico/.svg, manifest.json** present.

## Responsive (verify each width)
- [ ] 320 · [ ] 360 · [ ] 375 · [ ] 390 · [ ] 414/430
- [ ] 768 · [ ] 820 · [ ] 1024
- [ ] 1280 · [ ] 1440 · [ ] 1728 · [ ] 1920
- [ ] No horizontal scroll at any width.
- [ ] No overlapping elements / clipped shadows / stretched images.
- [ ] Consistent padding across breakpoints.
- [ ] Two-col sections collapse to one below `lg`.
- [ ] Mobile is redesigned, not shrunk.

## Mobile
- [ ] Header ≤76px; logo no-wrap; one call button.
- [ ] Bottom CTA respects `env(safe-area-inset-bottom)`.
- [ ] Bottom CTA Call 55% / Book 45%.
- [ ] Footer padded so CTA never covers content.
- [ ] Cards stack with equal spacing.
- [ ] Touch targets ≥44×44.
- [ ] Dynamic Island / home indicator safe.
- [ ] `body{overflow-x:hidden}` safety net.

## Desktop
- [ ] One container width; perfect alignment.
- [ ] Even section spacing / visual rhythm.
- [ ] Hero 52/48, vertically centered.
- [ ] 3-up grids, consistent gaps, equal heights.
- [ ] No oversized empty gaps.

## Animation
- [ ] Reuse `lib/animations.ts` variants/timings.
- [ ] Signature easing everywhere.
- [ ] Scroll reveals `once:true`, margin `-80px`.
- [ ] Hover: card lift, button scale, image zoom.
- [ ] `prefers-reduced-motion` honored.
- [ ] 60fps; transform/opacity only; no smooth-scroll lib.

## SEO
- [ ] Metadata (title template, description, keywords, canonical).
- [ ] Open Graph + Twitter cards.
- [ ] LocalBusiness/Plumber JSON-LD (NAP, geo, hours, rating, areas, services).
- [ ] FAQPage JSON-LD.
- [ ] `sitemap.ts` + `robots.ts` (production domain).
- [ ] Semantic landmarks, single H1, descriptive alts.
- [ ] NAP consistent with Google Business.

## Accessibility
- [ ] ARIA on icon buttons / menu / accordion / slider.
- [ ] Full keyboard operability + visible focus.
- [ ] AA contrast (incl. text over imagery).
- [ ] Reduced-motion media query.
- [ ] No color-only meaning.

## Performance / Core Web Vitals
- [ ] `npm run build` passes; typecheck + lint clean.
- [ ] CLS ≈ 0 (aspect ratios, fonts, reserved space).
- [ ] LCP < 2.5s (hero preload/priority).
- [ ] INP < 200ms (lean JS).
- [ ] Bundle lean; one icon library; no unused deps.
- [ ] `compiler.removeConsole` in production.
- [ ] First Load JS in the ~190 kB range (no heavy client deps added).

## Content & conversion
- [ ] Phone (`tel:`) in header, hero, floating, emergency, FAQ, contact, footer.
- [ ] Emergency/24-7 messaging + response-time promise.
- [ ] Trust stack (licensed/insured/years/family/warranty/rating).
- [ ] Every section ends with a CTA; Call is the dominant action.
- [ ] Bullets ≤4; concise service copy; real local FAQ.

## Code quality
- [ ] No client name hardcoded in components (data in `constants/`).
- [ ] `Providers` matches the brand (no leftover dark/gold toaster).
- [ ] All data typed (`types/index.ts`).
- [ ] No dead files / unused exports / commented-out code.
- [ ] Only packages actually imported are installed.

## Deployment
- [ ] One dev server during development; clean `.next` before release if corrupted.
- [ ] Production domain set in metadata, `sitemap.ts`, `robots.ts`.
- [ ] `public/` launch assets added (OG image, icons, manifest).
- [ ] `npm run build` succeeds on CI; environment variables set.
- [ ] Post-deploy: verify CWV (PageSpeed/Lighthouse), JSON-LD (Rich Results Test), and a real-device mobile pass.
- [ ] `npm audit` reviewed; no high vulns shipped knowingly.
