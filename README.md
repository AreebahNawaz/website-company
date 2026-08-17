# IRAB Technologies — Website Redesign

React + Vite + Tailwind v4, with an original Three.js hero (a wireframe network
sculpture — not a copy of any other site's asset), inspired by the layout
rhythm and dark, bold agency feel of atomcamp Arabia. All copy is IRAB's real
content (services, products, team, blog, contact) carried over from irabtech.com.

## Run it

```
npm install
npm run dev
```

Build for production:

```
npm run build
```

Output goes to `dist/`.

## Notes

- Team photos: drop real headshots into `public/team/` as `zunera.jpg`,
  `saboor.jpg`, `jawad.jpg` (paths already wired up in `src/data/content.js`)
  to replace the initials avatars.
- Content lives in one place: `src/data/content.js`. Edit copy there, not
  inside components.
- The 3D hero (`src/three/NetworkCore.jsx`) respects `prefers-reduced-motion`
  and lazy-loads so it doesn't block the rest of the page.
- Colors/fonts are design tokens in `src/index.css` (`@theme` block) — reuses
  your existing IRAB palette: `#152F35` dark teal, `#D8F23F` chartreuse,
  `#F5F6F3` off-white.
