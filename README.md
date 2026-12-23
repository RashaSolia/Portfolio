# Portfolio

My personal portfolio site: a single-page React app with the work I would show first, what I build with, and how to reach me.

**Live:** https://portfolio-flame-six-91.vercel.app

## What is here

- Hero with a short at-a-glance panel (currently, based in, open to)
- Selected work: four projects with screenshots and Live / Code links, plus four more in a compact list
- About, skills grouped by purpose, and an experience / education timeline
- Contact with email and a CV download
- Light and dark themes, remembered across visits and defaulting to the system setting

## Tech

React 18 · Vite · hand-written CSS (no UI framework). Motion is a small IntersectionObserver reveal that turns itself off under `prefers-reduced-motion`.

## Running it

    npm install
    npm run dev     # http://localhost:5173
    npm run build
    npm run preview

## Structure

    index.html            fonts, theme bootstrap, meta
    src/index.css         design tokens, base, layout, sections
    src/data.js           projects, skills, timeline content
    src/components/       Header, Hero, Work, About, Skills, Timeline, Contact, Footer
