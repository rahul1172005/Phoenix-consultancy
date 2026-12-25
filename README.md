# Phoenix Education Consultancy

Modern admissions and counselling website for **Phoenix Education Consultancy**, showcasing 45+ Tamil Nadu colleges and universities across engineering, medical, arts & science, management, law, and agriculture.

## Features

- **Editorial Design & Typography:** Clean color-blocked design built with **Geist** (light display headings) and **Inter** (body copy), pill buttons (`rounded-full`), and mobile-first responsive layouts.
- **Tamil Nadu Colleges Logo Marquee:** Infinite 3-row horizontal marquee displaying 45 current college logos with pause-on-hover and direct navigation to each college's overview briefing.
- **Searchable Colleges Showcase (`/colleges`):** Filter by live search (college name, city, course, or entrance exam), stream category pills, and city dropdown. Click any college card to view its overview briefing and submit an application request.
- **Pages:** Home (`/`), Colleges (`/colleges`), About (`/about`), and Contact (`/contact`).

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- React Router DOM
- `@fontsource-variable/geist` & `@fontsource/inter`

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Type-check:

```bash
npx tsc --noEmit
```
