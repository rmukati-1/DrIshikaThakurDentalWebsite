# PureSmile Dental — Proceed Checklist

Living checklist for the Figma Make **Version 2** export. Source: [Figma design](https://www.figma.com/design/9kmWMllBHbseSZPr9phoAA/Premium-Dental-Clinic-Website).

## Locked defaults

| Item | Choice |
|---|---|
| Booking | Web3Forms → email on submit |
| Hosting | Vercel |
| Images | Stable Unsplash CDN URLs (swap for clinic photos later) |
| Analytics | Google Analytics 4 |
| Validation | `react-hook-form` + `zod` |
| Routing | `/` + `/treatments/:slug` |

## Phase status

- [x] **Phase 0** — Figma Make v2 in workspace + this doc
- [x] **Phase 1** — Local bootstrap (`npm i` / `npm run dev`)
- [x] **Phase 2** — Images stable (Unsplash CDN URLs already used)
- [x] **Phase 3** — Booking → Web3Forms + react-hook-form/zod (needs your API key)
- [ ] **Phase 4** — Deploy to Vercel (when you ask to push)
- [x] **Phase 5** — SEO meta + sitemap + robots
- [x] **Phase 6** — GA4 funnel events (needs `VITE_GA4_ID`)
- [x] **Phase 7** — Treatment shareable routes (`/treatments/:slug`)

## Inventory (Phase 1)

| Area | Location |
|---|---|
| Main page + booking form | `src/app/App.tsx` |
| Booking submit helper | `src/lib/booking.ts` |
| Analytics | `src/lib/analytics.ts` |
| Theme tokens | `src/styles/theme.css` |
| Image fallback | `src/app/components/figma/ImageWithFallback.tsx` |
| SPA rewrites | `vercel.json` |

## What you still need to provide

1. **Web3Forms access key** — create free at [web3forms.com](https://web3forms.com), put in `.env` as `VITE_WEB3FORMS_KEY=...`
2. **GA4 measurement ID** (optional until Phase 6) — `VITE_GA4_ID=G-XXXXXXXX`
3. **Clinic email** that should receive bookings (set in Web3Forms dashboard)
4. Ask when ready to **push to GitHub + deploy Vercel**

## Local commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## Env template

Copy `.env.example` → `.env` and fill values. Never commit `.env`.
