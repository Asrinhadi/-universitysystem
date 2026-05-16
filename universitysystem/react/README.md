# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Miljøvariabler

Kopier `.env.example` til `.env` og fyll inn:

- `VITE_SANITY_PROJECT_ID` — Sanity prosjekt-ID (eksponeres til browser, OK)
- `SANITY_PROJECT_ID` — samme verdi, brukt av backend
- `SANITY_WRITE_TOKEN` — Sanity-token med skrive-rettigheter. **Må aldri ha `VITE_`-prefiks** — da havner det i frontend-bundlet og kan misbrukes.

## Kjøre lokalt

Skrive-endepunkter ligger i `api/` (Vercel-konvensjon). For å kjøre dem lokalt:

```bash
npm install -g vercel
vercel dev
```

Alternativt kun frontend (skriving vil ikke fungere):

```bash
npm run dev
```

## Deploy

Deploy til Vercel — `api/`-mappen blir automatisk serverless functions. Sett miljøvariablene i Vercel-dashboardet (Project → Settings → Environment Variables).

## Sikkerhet

`src/misc/sanityClient.js` er en **lese-klient** uten token og kan brukes trygt fra browser.
All skriving (`create`, `patch`, `delete`) skal gå gjennom `api/`-endepunktene, som validerer input på server før de bruker `SANITY_WRITE_TOKEN`.
