# Boring Investing

A static Next.js site that showcases stock analysis for a handful of companies.
It is built with the Next.js App Router, styled with Tailwind CSS v4, exported to
static HTML, and deployed to GitHub Pages.

## Tech stack

- **Next.js (App Router)** with `output: 'export'` for a fully static site.
- **Tailwind CSS v4**, configured from CSS (`src/app/globals.css`); there is no
  `tailwind.config.js`.
- **Recharts** for charts (client components).
- **TypeScript**, type-checked with `tsc --noEmit`.
- **GitHub Pages** for hosting, published by GitHub Actions.

## Commands

- `npm run dev` — start the dev server at http://localhost:3000.
- `npm run build` — produce the static export in `out/`.
- `npm run typecheck` — run `tsc --noEmit`.
- `npm run lint` — run ESLint (`eslint .`) over the flat config.

## Folder structure

Routing uses the App Router, so a route exists only where there is a `page.tsx`.
Everything else in a route folder (a `components/` or `data/` subfolder) is
colocated and never becomes a route.

```
src/
  design-system/
    classical.css                 Tokens, base type and component classes (see Design system)
    index.ts                      Barrel re-exports
    components/<Component>.tsx    Reusable UI primitives
  methods/<type>.md               Analytical method per company type (e.g. software.md)
  charts/<Chart>.tsx              Reusable chart components (LineChart, BarChart)
  templates/<template>.tsx        Layout templates, one per company type (software.tsx)
  lib/                            Shared helpers (stocks registry, base path, raw data builder)
  companies/
    <SYMBOL>/
      CLAUDE.md                   Company-specific notes; references methods/<type>.md
      references.md               External data sources
      components/<Component>.tsx  Helper components used only by this stock
      data/<data>.ts              Typed data for this stock
  app/
    layout.tsx                    Root layout and global styles
    page.tsx                      Home page: directory of all stocks
    data/[symbol]/page.tsx        Raw data page for every stock (one route, all companies)
    <SYMBOL>/
      page.tsx                    Thin route file; imports from src/companies/<SYMBOL>
public/
  .nojekyll                       Stops GitHub Pages from processing `_next/`
```

### Where code goes

- **Shared across stocks** → `src/design-system/` (UI primitives) or
  `src/charts/` (charts). Import from the barrels, for example
  `import { Card } from '@/design-system'`.
- **A layout shared by companies of one type** → `src/templates/<type>.tsx`. Each
  stock page renders exactly one template. Add a new template (for example
  `bank.tsx`) when a company type needs a different layout, and add its name to
  the `CompanyTemplate` union in `src/lib/stocks.ts`.
- **Specific to one stock** → `src/companies/<SYMBOL>/components/` and
  `src/companies/<SYMBOL>/data/`. The route file at `src/app/<SYMBOL>/page.tsx`
  is a thin wrapper that imports from `src/companies/<SYMBOL>/`.

## Adding a new stock

1. Register it in `src/lib/stocks.ts` (`STOCKS` array), choosing a `template`.
2. Create `src/companies/<SYMBOL>/data/*.ts` typed against the template's data
   type (for the software template, `SoftwareFinancials` in
   `src/templates/software.tsx`). Use `export default` so the page can import
   the object directly.
3. Create `src/app/<SYMBOL>/page.tsx` that imports the data and renders the
   chosen template. Use `MSFT` as the reference implementation.
4. Fill in `reverseDcf` on the financials object (shares outstanding, net
   cash, the latest actual and forward-year free cash flow, with sources in
   `references.md`), so the base template renders the reverse DCF sections.
5. Add any stock-only sections under `src/companies/<SYMBOL>/components/`.

## Updating a stock after annual results

When a company reports a full fiscal year, its estimate year becomes a
reported year and a new estimate year is added. Keep the full history in the
data files. The page shows at most ten reported fiscal years plus the estimate
years and drops older ones on its own, but the stored ten-year medians and any
prose that names dropped years must be updated by hand. The details are in
"Year window" in `src/companies/CLAUDE.md`.

## Raw data pages

`/data/<SYMBOL>` shows every figure in a company's data files as Excel-style
numeric tables. A single route, `src/app/data/[symbol]/page.tsx`, serves every
stock in `STOCKS`. `src/lib/companyData.ts` imports
`src/companies/<SYMBOL>/data/financials.ts` and, when it exists, `segments.ts`
by symbol, and `buildRawSheets` in `src/lib/rawData.ts` turns their exports into
tables that the shared `Workbook` component renders. The builder recognises the
shapes the data files already use: year-keyed records (`[{ year, ... }]`),
`label`/`values` series whose columns come from a sibling `<stem>Years` array
or the template's years, `{ columns, rows }` tables, and keyed records. A new
stock therefore needs no extra work for its raw data page, provided its data
keeps to those shapes. Every company page links to its raw data from the
footer.

## Imports and paths

- `@/*` maps to `src/*` (see `tsconfig.json`).
- `next/link` and `next/image` prepend the base path automatically. For URLs you
  build by hand (files in `public/`), wrap them with `withBasePath` from
  `src/lib/basePath.ts`.

## GitHub Pages deployment

- The site is a Pages **project** site, served from `/<repo>`
  (`/boring-investing`). `next.config.mjs` sets `basePath`/`assetPrefix`
  accordingly in production; local development is served from the root.
- If the repository is renamed, update `repository` in `next.config.mjs`, or set
  `NEXT_PUBLIC_BASE_PATH` to override it.
- `.github/workflows/deploy.yml` builds the export and publishes it on every push
  to `release`. Enable Pages once in the repository settings with
  **Source: GitHub Actions**.

## Design system

- The design system is the "Ledger" system from Claude Design, configured with
  Newsreader headings, Karla body and interactive labels, Regular (500) heading
  weight and Compact (0.9) density. All sizes use `rem`; spacing is driven by a
  `--density` multiplier.
- `src/design-system/tokens/` holds one file per concern (`fonts.css`,
  `colors.css`, `typography.css`, `spacing.css`, `elevation.css`, `motion.css`,
  `base.css`), mirroring the upstream Claude Design project. `styles.css` is the
  import-only entry point that loads them all, and `components.css` carries the
  component classes (`.btn`, `.card`, `.nav`, …) used by the React components.
  Both are loaded once from `src/app/layout.tsx`.
- Base resets and element defaults apply globally from `tokens/base.css`; there
  is no wrapper class. Style through the token names the way the upstream
  template does — sizes from the `--text-*` scale (Tailwind's `text-xs`…
  `text-3xl` utilities carry the same names and values), de-emphasized text via
  `var(--text-secondary)` / `var(--text-muted)`, widths via `var(--page-max)`
  and `var(--measure)`, radii via `var(--radius-*)` — rather than hard-coding
  values. In Tailwind arbitrary values, a font family needs the hint form
  `font-[family-name:var(--font-heading)]` (`font-[var(...)]` compiles to
  font-weight), and off-scale numeric sizes like `text-2.75` generate no CSS at
  all.
- `/components` (`src/app/components/`) is a living gallery that demos every
  component and its variations; update it when adding or changing a component.

## Conventions

- Charts use Recharts and must be client components (`'use client'`), since the
  static export has no server at runtime.
- JSON data files are the source of truth for a stock's figures; keep TypeScript
  data shapes next to the template that consumes them.
