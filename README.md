# Shree Raksha — The Series

A cinematic, streaming-inspired portfolio for **Shree Raksha Sivasubramani**: Data Analyst & Technical Consultant with MS Data Analytics.
Every section is an episode, every project is an Original, and the whole site plays like a series.

Live: https://shree-raksha-portfolio.vercel.app

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service and uses none of their logos.

## Run it locally

Requires **Node.js 20 or newer** (built and tested on Node 24).

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/`. It is deployed on Vercel (framework Vite, install `npm ci`, build `npm run build`, output `dist`); `vercel.json` adds security headers and long-term caching for the hashed files in `/static`. Any host that serves the site from the domain root works the same way (a GitHub Pages project site would need a Vite `base`).

## Updating the content

**Most content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts)**, written from the resume. A few short labels (section headings, button text) live in the components.

| To change… | Edit |
| --- | --- |
| Name, intro, email, LinkedIn, GitHub, specializations, proficient-in list | `profile` |
| A project, or a new one | `projects` (add an object; it appears in Originals, the overlay, the resume sheet and the counts) |
| Achievements / certifications | `achievements`, `certifications` |
| Skills and their "where it's used" notes | `skillCategories`, `skillEvidence` |
| Seasons and episodes (My Journey) | `seasons` |
| Top 10 row | `topPicks` |
| ▶ Play Intro highlight reel | `introSlides` |
| Profile order (Recruiter / Data Leader / Creative) | `viewerProfiles` |
| Opening studio card text | `profile.originalLabel` |

**Resume:** replace `public/assets/Shree_Raksha_Resume.pdf`.

**Photo:** the original photos are not stored in this repo. To rebuild the portraits, put `pic1.jpeg` (high-res photo) and `pic.png` (background-removed cutout with the same framing) in the project root, then run:

```bash
npm run images
```

This rebuilds the responsive WebP portraits and the social share image in `public/assets/`. To rebuild only the share image (it uses the committed `portrait-1100.webp`), run `npm run og`.

## What's inside

```
src/
  data/portfolio.ts        ← single source of truth (from the resume)
  App.tsx                  ← stages: opening → profile select → home; overlays
  components/
    OpeningSequence        ← black → studio card → SHREE RAKSHA → THE SERIES → portrait → ▶ PLAY
    ProfileSelector        ← "Who's watching?" (changes section order only)
    Navbar                 ← hide-on-scroll nav, profile switcher, mobile menu
    Hero                   ← billboard: parallax portrait, particles, light streaks, floating chips
    PlayIntro              ← ▶ Play Intro: zoom into portrait → highlight reel (pause, ← →, tap zones)
    ContinueWatching       ← cards with real "watched" progress bars
    About                  ← The Pilot
    Seasons / EpisodeCard  ← My Journey as seasons and episodes
    Originals / ProjectCard← snap rail moved with ‹ › buttons (swipe on touch); the page is never scroll-jacked
    ProjectModal           ← full-screen project overlay with a shared-element transition
    Poster                 ← generated key art for each project
    TopPicks               ← Top 10-style row
    Skills                 ← skill genres; each card shows where the skill appears
    Achievements           ← award-poster cards + certification rail (links to credentials)
    ResumeViewer/ResumeModal ← designed resume sheet, PDF viewer, download
    FinalCTA               ← TO BE CONTINUED… + contact links
    CustomCursor, fx.tsx   ← cursor states, magnetic buttons, 3D tilt, text reveals, particles
  hooks/                   ← Lenis smooth scroll + scroll lock, dialog focus trap, media queries, watch progress
scripts/
  build-images.mjs         ← portrait pipeline (sharp); needs the original photos
  build-og.mjs             ← 1200×630 share image from the committed portrait
vercel.json                ← security headers + immutable caching for /static
```

**Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.

## Accessibility and performance

- `prefers-reduced-motion` is respected: smooth scroll, the custom cursor, tilt, particles, grain and light streaks turn off, and the opening jumps straight to its final frame.
- Hover effects only run on devices with a precise pointer. Touch devices get tap interactions and native swipe rails; the decorative animation loops are off on phones.
- The custom cursor appears only with a mouse or trackpad.
- Dialogs keep keyboard focus inside and return it to the button that opened them. Skill tabs follow the ARIA tabs pattern (arrow keys, Home, End), and the scrolling rails can be focused and scrolled with the keyboard.
- Portraits are responsive WebP files (17–67 KB). Overlays are code-split, and particles pause when they're off screen.

## Keyboard shortcuts

- **Opening:** Enter or Esc skips it.
- **Play Intro:** Space pauses, ← and → change slides, Esc closes.
- **Project and resume overlays:** Esc closes.
- **Skill categories:** ↑ ↓ ← → move between tabs, Home and End jump to the first and last.
