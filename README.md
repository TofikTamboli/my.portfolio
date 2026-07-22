# AI Engineer Portfolio

Premium, recruiter-focused portfolio built with React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, and GSAP (ScrollTrigger).

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to /dist
npm run preview   # preview the production build
```

Requires Node 18+.

## Where to put your real content

- **Name / role / headline** — `src/components/Hero.tsx`
- **Nav brand + profile circle** — `src/components/Nav.tsx` (swap the empty circle div for an `<img>` once you have a headshot)
- **About copy + facts** — `src/components/About.tsx`
- **Projects** — `src/data/projects.ts` (title, description, features, tech stack keys, GitHub/live links). Add or remove tech by editing `src/lib/techIcons.tsx`.
- **Footer social links** — `src/components/Footer.tsx`

## Notable implementation details

- **Theme**: `src/hooks/useTheme.ts` — reads `localStorage`, falls back to `prefers-color-scheme` on first visit, applies a `.dark` class read by Tailwind (`darkMode: 'class'`). An inline script in `index.html` sets the class before paint to avoid a flash of the wrong theme.
- **Theme toggle**: `src/components/ThemeToggle.tsx` — single icon button, Framer Motion `AnimatePresence` cross-fades/rotates between sun and moon with a spring.
- **Hero background**: `src/components/HeroBackground.tsx` — ~46 thin vertical lines with a CSS keyframe (`.flow-line` in `src/index.css`) animating gradient position + opacity, staggered randomly for an organic flow.
- **Scroll animations**: `src/components/Reveal.tsx` is a reusable GSAP ScrollTrigger wrapper (fade + slide + optional blur-to-sharp) used across About/Projects headers; `Projects.tsx` staggers the card grid; `Hero.tsx` runs a GSAP timeline on mount for the load-in sequence.
- **Magnetic buttons**: `src/components/MagneticButton.tsx` — cursor-responsive movement via Framer Motion springs, ripple on click, glow border on hover, and an icon that nudges on hover.
- **Tech icons**: `src/lib/techIcons.tsx` uses official brand icons from `react-icons` (`simple-icons` + `tabler-icons` sets).

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · Framer Motion · GSAP + ScrollTrigger · react-icons
