# 📚 Lessons Learned

Every correction, optimization, and architectural decision from building **and cleaning up** this project.
Each is a default to apply from day one on the next plumbing site.

---

## Header / Navigation
- **White nav text was invisible over the light hero panel** → nav text is **always dark** (don’t rely on
  a transparent-over-image assumption when the hero has a light half).
- **Redundant round phone icon** beside the call button felt crowded → **one** prominent call button at
  every breakpoint; hamburger enlarged to **44×44** with breathing room.
- **Header used a wider container than sections** → unified everything to **`.container` (1400px)**;
  dropped `.container-wide` from nav + footer for one consistent grid.

## Hero
- Was `96svh` with a redundant **72px mobile nav spacer** → **`92svh`** and spacer removed (image stacks
  on top on mobile, so the nav overlaps the image, not the copy).
- Headline `clamp` floor lowered (2.75→**2.4rem**) to prevent **320px overflow**.
- Trust badges switched from `whitespace-nowrap` to wrapping (nowrap caused horizontal scroll on small
  screens).

## Icons
- Replaced all **emoji** (💎🏆⚡📞✅) with **lucide-react** line icons in branded badges (Why-Us, Process)
  — emoji looked cheap/inconsistent. Fixed an id↔key mismatch so each service card gets its own icon.
- **Standardize on one icon library** (lucide). `react-icons` was redundant and removed.

## Images (the #1 source of bugs)
- Shipped wrong photos by trusting Unsplash IDs without looking: a **screwdriver-bits** photo on the Water
  Heater card; **people cooking**, a **dining room**, and **tool bits** as Before/After “before” images.
  **Rule: always download and visually inspect every image.** A 200 response proves nothing about subject.
- Clean royalty-free **tankless-water-heater / mechanical-room** photography essentially doesn’t exist on
  Unsplash (results are tools/welders/electricians/skincare/living rooms). Use a **premium fixture with
  visible hot/cold valves**, or source from a licensed library — and **flag the limitation** rather than
  ship something off-brand.
- Banned forever in this vertical: tools/wrenches/drill-bits/toolboxes, electronics, welders, electricians,
  insulation, blueprints, skincare, living/dining rooms, generic construction, blurry stock, “industrial
  pipe rooms.”
- Before/After rebuilt as an interactive **drag slider** (clip-path so images never squash) with **matched
  same-type pairs**; switched to **fixed aspect ratio** to eliminate CLS and stretching; added skeleton +
  `onError` fallback.

## Service cards
- The floating icon badge was **clipped** because it lived inside the image’s `overflow-hidden` box →
  moved it into the content layer, reduced ~20%, glass/blur + shadow, centered icon, identical per card.
- **Equal heights** via `items-stretch` + `mt-auto` CTA; resting card shadow added; body text darkened to
  `#475569`; **bullets capped at 4**; descriptions kept concise.

## Floating CTA / mobile
- Fake `pb-safe` class did nothing → real **`env(safe-area-inset-bottom)`**; bar lifted off the home
  indicator; **Call 55% / Book 45%**; **footer bottom-padded** so the bar never covers content.

## Performance
- Confirmed `next/image` serving **AVIF** (~4.5 KB) with full responsive srcset; added **`minimumCacheTTL`
  = 1 year** for instant repeat loads; **hero `priority`**, everything else lazy. Fixed aspect ratios →
  **CLS ≈ 0**. Production build: home **First Load JS ≈ 193 kB**.

## Production cleanup (technical debt removal)
- **165 packages removed.** Legacy starter deps never used by the site: `three`, `@react-three/fiber`,
  `@react-three/drei`, `gsap`, `@gsap/react`, `lenis`, `recharts`, `@tanstack/react-table`, `react-icons`,
  `react-spinners`, `class-variance-authority`, `next-themes`, and **all 16 `@radix-ui/*`**. Proven by
  static import analysis, not assumptions.
- **`Providers.tsx` carried another template’s DNA:** `next-themes` with `defaultTheme="dark"` (the site is
  light) and a **dark/gold-bordered Toaster**. Removed theming + smooth-scroll; Toaster re-themed to light
  (white bg, `#E2E8F0` border, soft shadow). Don’t inherit a starter’s providers blindly.
- **`lib/utils.ts` was fully dead** (`cn()`/`formatPhone()`/`telHref()` unused) → deleting it made
  `clsx` + `tailwind-merge` removable. Re-add `cn()` deliberately only when conditional classes appear.
- **`hooks/` was fully dead** (`useCountUp`, `useScrollAnimation`) → removed.
- **`lib/animations.ts` was 87% dead** → trimmed from ~30 exports to the 4 used (`fadeUp`, `fadeRight`,
  `staggerChildren`, `defaultViewport`), removing the gold `cardHoverSubtle` leftover.
- **Tailwind config** had an unused `darkMode:['class']` and a `./pages/**` glob with no `pages/` dir →
  removed. `suppressHydrationWarning` (a next-themes artifact) removed from `layout.tsx`.

## Tooling / process gotchas
- **Two `next dev` servers on the same `.next` corrupt the build** (“missing required error components”).
  Run one; `rm -rf .next` to recover.
- **zsh doesn’t word-split unquoted variables** — use arrays in shell scripts/loops.
- **localtunnel is flaky** (intermittent 502/503 and orphaned subdomains); **ngrok is more reliable** for
  sharing local previews (one-time interstitial on first visit).
- **Preview tooling can disconnect mid-session** — when you can’t screenshot, verify via downloaded image
  inspection + `build`/`lint`/`typecheck` + curl, and say so honestly.

## Open follow-ups (not code debt — need assets/decisions)
- Add real **`public/og-image.jpg` (1200×630)**, **`apple-touch-icon.png`**, **`favicon.ico`** (referenced
  by metadata but currently missing → 404s).
- `npm audit`: 5 transitive vulns (pre-existing) — resolve by bumping Next.js on cadence, not `--force`.
