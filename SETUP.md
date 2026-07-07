# Roma Plumbing — Setup Guide

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
```

Open http://localhost:3000

---

## Production Build

```bash
npm run build
npm run start
```

---

## Project Structure

```
roma-plumbing/
├── app/
│   ├── layout.tsx          ← Root layout + SEO + LocalBusiness schema
│   ├── page.tsx            ← Main page (all sections assembled)
│   ├── globals.css         ← Design system + CSS tokens
│   ├── robots.ts           ← robots.txt
│   └── sitemap.ts          ← sitemap.xml
│
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx  ← Sticky glass nav + mobile drawer
│   │   └── Footer.tsx      ← Mega footer with emergency CTA
│   ├── sections/
│   │   ├── Hero.tsx        ← 3D scene + cinematic hero
│   │   ├── Services.tsx    ← 6-service card grid
│   │   ├── WhyUs.tsx       ← Trust + differentiators
│   │   ├── Emergency.tsx   ← 24/7 emergency banner
│   │   ├── Process.tsx     ← 4-step process
│   │   ├── Reviews.tsx     ← Google reviews grid
│   │   ├── ServiceAreas.tsx← GTA coverage map
│   │   ├── FAQ.tsx         ← Accordion FAQ + schema
│   │   └── Contact.tsx     ← Full contact form
│   └── shared/
│       └── FloatingCTA.tsx ← Floating call button + mobile sticky bar
│
├── providers/
│   └── Providers.tsx       ← Lenis smooth scroll + theme + Sonner
│
├── hooks/
│   ├── useScrollAnimation.ts
│   └── useCountUp.ts
│
├── lib/
│   ├── animations.ts       ← All Motion variants
│   └── utils.ts            ← cn() + helpers
│
├── constants/
│   └── index.ts            ← All company data, services, FAQs, etc.
│
└── types/
    └── index.ts
```

---

## Customization

### Update company data
Edit `constants/index.ts` — all business info is centralized there.

### Update phone number
Change `COMPANY.phoneRaw` and `COMPANY.phone` in `constants/index.ts`.

### Add your logo
Place `logo.svg` or `logo.png` in `/public/` and update `Navigation.tsx`.

### Add real photos
- Replace placeholder sections with `next/image` components
- Add before/after images to a `BeforeAfter` section
- Add team photos to `WhyUs.tsx`

### Connect the contact form
In `components/sections/Contact.tsx`, replace the `setTimeout` in `onSubmit`
with your actual API call (e.g., to Resend, Formspree, or your own backend).

### Analytics
In `app/layout.tsx`, add your Google Analytics / GTM / PostHog script tags.

### Domain
Update the `metadataBase` URL in `app/layout.tsx` to `https://www.romaplumbing.ca`
(or your actual domain).

---

## SEO Features

- ✅ LocalBusiness JSON-LD schema
- ✅ FAQPage JSON-LD schema
- ✅ OpenGraph + Twitter Cards
- ✅ Canonical URLs
- ✅ robots.txt
- ✅ sitemap.xml
- ✅ Semantic HTML headings
- ✅ Alt text on all images
- ✅ Mobile-first responsive

## Performance

- ✅ Dynamic import for Three.js (code-split, SSR-safe)
- ✅ Suspense boundary around 3D Canvas
- ✅ Next.js Image optimization
- ✅ Font preloading via next/font
- ✅ Lenis smooth scroll (passive listeners)
- ✅ CSS animations prefer-reduced-motion safe
