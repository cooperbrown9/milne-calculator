# Milne Brix Calculator (Web)

A web port of the Brix calculator from the Milne React Native app, built with
Vite + React + TypeScript. The calculation logic is ported 1:1 from the original
app's Redux conversion reducer and verified against it.

## Features

Pick a **starting Brix** value, then use the four tabs:

- **Brix** — metrics for the selected Brix (gravity, solids & total lbs/gallon,
  solids lbs/metric ton, gallons/metric ton), with an Imperial ⇄ Metric toggle.
- **Dilution** — dilute from the starting Brix down to a target Brix; shows the
  water / concentrate split, toggling between **By Volume** and **By Weight**.
- **Juices** — single-strength Brix values for 57 juices; tap one to set the
  dilution target.
- **Cost** — enter a price in any unit (per gallon / lb / ton / kg / solid lb)
  and see the equivalent price in every other unit at the starting Brix.

## Data & logic

- `src/data/brix-data.json` — the 761-row Brix reference table (1.0 → 77.0).
- `src/data/juice-list.json` — single-strength juice Brix values.
- `src/calc.ts` — pure, typed port of the original conversion formulas.

## Develop

```bash
npm install    # if node_modules isn't present for your platform
npm run dev     # start the dev server
npm run build   # type-check + production build
npm run preview
```

> Note: `node_modules` is platform-specific (native Vite/rolldown binary). If you
> move the project between machines/OSes, run `npm install` to fetch the right
> binary for your platform.
