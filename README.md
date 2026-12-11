# CoddyCamp — 3D concept website

An **unofficial concept redesign** of the [CoddyCamp IT Academy](https://coddycamp.uz/) website: a cinematic, scroll-driven 3D journey from the street, through a reconstructed academy building, up a story staircase and into the main site.

**Live demo:** https://coddycamp-kappa.vercel.app

> This project is not affiliated with or endorsed by CoddyCamp. Texts, logo and photos come from the official site [coddycamp.uz](https://coddycamp.uz/) and the official Telegram channel [t.me/coddycamp](https://t.me/coddycamp); every item keeps its source link in `src/data/verified.ts`. The consultation form is a mock and sends nothing to a server.

## Features

- **3D building** (`src/components/Building.tsx`): reconstructed from one official facade photo. Proportions are estimated; the interior is a conceptual visualisation inspired by official interior photos.
- **Cinematic intro**: brand loader → street arrival → logo reveal → doors open → lobby → story staircase → summit. It can be skipped from the first screen.
- **Explore mode**: clickable 3D hotspots, each labelled as documented (real photos) or conceptual.
- **Verified content**: mentors, courses, branches, FAQ and Hackathon 2026 results, each with its source and verification status.
- Uzbek / Russian / English, course quiz, a consultation form with validation, responsive layout and reduced-motion support.

## Stack

Vite · React 19 · TypeScript · Three.js · React Three Fiber · lucide-react

## Run locally

```bash
npm install
npm run dev      # http://localhost:5180
npm run build
```

## Content still needing verification

The official sources don't publish the founding history, which branch the modelled building is, interior plans, or individual student achievements. These are marked as placeholders in `src/data/story.ts` and `src/data/verified.ts`.
