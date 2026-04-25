# lumio-landing

Marketing landing page for [Lumio](https://github.com/symonbaikov/lumio) — an open-source finance-ops platform.

**Live:** [graceful-hope-production-1557.up.railway.app](https://graceful-hope-production-1557.up.railway.app)

---

## Stack

- **React 18** + **TypeScript**
- **Vite 5** — build tooling
- **SCSS** — component-scoped styles, CSS custom properties for theming
- **serve** — static file server for production

No UI framework, no runtime dependencies beyond React.

## Getting started

```bash
git clone https://github.com/symonbaikov/lumio-landing.git
cd lumio-landing
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Type-check + production build → `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```
src/
├── components/       # One file per section
│   ├── Nav.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── SplitImport.tsx
│   ├── SplitAnalyze.tsx
│   ├── SplitCollab.tsx
│   ├── OpenSource.tsx
│   ├── Privacy.tsx
│   ├── Personas.tsx
│   ├── Free.tsx
│   ├── Quotes.tsx
│   ├── FAQ.tsx
│   ├── FinalCTA.tsx
│   └── Footer.tsx
├── styles/           # Per-section SCSS partials + variables
└── main.tsx
```

## Deployment

Deployed on [Railway](https://railway.app) via GitHub integration. Every push to `main` triggers a new build.

```bash
# Railway builds and serves automatically on push
git push origin main
```

The build command is `npm run build` and the static `dist/` folder is served with `serve`.

---

Built by [Symon Baikov](https://github.com/symonbaikov) · landing for [symonbaikov/lumio](https://github.com/symonbaikov/lumio)
