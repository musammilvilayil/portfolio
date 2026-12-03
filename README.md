# Muhammad Musammil — Portfolio

Personal portfolio of Muhammad Musammil, full-stack developer and web designer in Kollam, Kerala
(Zenith Softworks). Rebuilt from scratch: **“Websites & software that feel made, not templated.”**

Built with React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion and Lenis. The page is
prerendered to static HTML at build time and hydrated in the browser.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, client build, prerender into dist/
npm run preview   # serve dist/ locally
```

## Where to change things

| What | File |
| --- | --- |
| Name, email, WhatsApp number, socials, nav | `src/data/profile.ts` |
| Every project: text, stack, links, colours, featured or not | `src/data/projects.ts` |
| Services, the four method rules, toolbox, journey, quick facts | `src/data/content.ts` |
| Colours, fonts, buttons, device frames | `src/styles/index.css` (tokens at the top) |
| Project screenshots | `src/assets/work/` (see below) |
| Portrait | `src/assets/me/portrait.webp` |
| Page title, description, social preview, JSON-LD | `index.html`, `public/og.jpg` |

### Adding a project

Add an entry to `PROJECTS` in `src/data/projects.ts`. Give it a `theme` (its own brand colours —
the panel, the detail sheet and the generated cover all use them). Set `featured: true` to give it a
large panel in “Selected work” (it then needs screenshots). Without a live site it gets a
typographic cover automatically.

### Screenshots

Each live project has four WebP files in `src/assets/work/`, named after its `shot` key:

| File | Size | Used for |
| --- | --- | --- |
| `<shot>.webp` | 1280 × 800 | browser frame, home page |
| `<shot>-2.webp` (optional) | 1280 × 800 | second page, shown on hover and in the sheet |
| `<shot>-m.webp` | 540 × 1169 | phone frame |
| `<shot>-sm.webp` | 640 × 400 | hero wall, index hover preview, mobile list |

The current set was captured from the live sites in December 2026 (desktop 1440 × 900, phone
390 × 844). Anything showing a private person’s details is left out (LifeDrop uses its hero only).

## Deploy

Static output in `dist/`. Works on Vercel, Netlify or Render Static Site:

- Build command: `npm run build`
- Output directory: `dist`

Set `SITE_URL` (for example `https://musammil.dev`) in the host’s environment so the build writes
the canonical link, absolute `og:image` URLs, `sitemap.xml` and the sitemap line in `robots.txt`.
On Vercel the production URL is picked up automatically when `SITE_URL` is not set.

## Structure

```
index.html              SEO head, Open Graph, Person JSON-LD
scripts/prerender.mjs   renders <App/> into dist/index.html, preloads hero fonts, writes sitemap
src/
  App.tsx               page composition; ?project=<slug> opens a project sheet
  entry-server.tsx      server render entry used by the prerender
  data/                 profile, projects, content (all copy lives here)
  sections/             Hero, BrandMarquee, SelectedWork, ProjectIndex, Services, Method, About, Contact, Footer
  components/           Header, MobileDock, ProjectSheet, device frames, ProjectGlyph, buttons, icons, motion helpers
  lib/                  image map, hooks, Lenis smooth scroll
  styles/index.css      design tokens and component classes
public/                 favicon, icons, og.jpg, robots.txt, manifest
DESIGN.md               the design system and its rules
PRODUCT.md              who the site is for and what it must do
```

## Quality checks done for this build

- axe-core (WCAG 2 A/AA + best practice): 0 violations at 1440 px and 390 px.
- Throttled mobile (Pixel 7, ~1.6 Mbps, 4× CPU): first paint ≈ 1.1 s, LCP ≈ 1.8 s, CLS 0.
- Every animation has a reduced-motion fallback; smooth scrolling is off under reduced motion
  and on touch devices.
- Project sheet: focus trap, Escape and the Back button close it, links are shareable.
