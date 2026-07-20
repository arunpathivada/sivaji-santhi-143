# Sivaji ♥ Santhi — Wedding Invitation

A mobile-first, bilingual (English + Telugu) digital wedding invitation for
**Sivaji & Santhi**, married **20 August 2026** at Puthikapeta Village,
Nellimarla Mandal, Vizianagaram District.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion**.
Frontend-only — no backend, no environment variables.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Best viewed on a phone-sized viewport (the layout is capped for mobile).

## Edit the invitation

Everything lives in one file: [`lib/wedding.ts`](lib/wedding.ts)
— names, dates, muhurtham time, venue, contact numbers, WhatsApp number, and
the gallery list. Change it there and the whole site updates.

- **Countdown target** is `muhurthamISO` (`2026-08-21T03:55:00+05:30`, the
  early-hours-of-Friday muhurtham). Adjust if you read the timing differently.

## Add the couple's photos

1. Drop image files into `public/gallery/` (e.g. `1.jpg`, `2.jpg`, …).
2. In `lib/wedding.ts`, set each gallery item's `src` to `/gallery/1.jpg`, etc.
   Items with `src: null` show an elegant placeholder tile.

Recommended: portrait (3:4) JP/WebP, ~1200px tall.

## Add background music (optional)

Place an audio file at `public/audio/theme.mp3`. The music toggle (top-left)
stays muted until tapped. If the file is absent, the toggle hides itself.

## Refine the avatars

The illustrated bride & groom are inline SVG in
[`components/decor/Avatars.tsx`](components/decor/Avatars.tsx) — edit colors or
shapes there.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, **New Project → Import** the repo.
3. Framework preset auto-detects **Next.js** — no configuration needed. Deploy.
