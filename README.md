# Smart Irrigation Demo

A product demo for table-grape growers in California's San Joaquin Valley.
Soil IoT probes (EC, moisture, temperature at 30 and 60 cm) drive a drip
irrigation schedule, and the demo shows the yield upside in packed boxes and USD.

**Live demo:** https://juanjo-muela-cascallana.github.io/smart-irrigation-demo/

The farm, its layout and the sensor readings are synthetic. Agronomic
relationships, prices and costs come from published sources.

- Product spec: [`docs/SPEC.md`](docs/SPEC.md)
- Research report: [`docs/RESEARCH.md`](docs/RESEARCH.md) (notes in `research_notes/`)
- Every model parameter and its source: [`src/data/assumptions.ts`](src/data/assumptions.ts), [`src/data/sources.ts`](src/data/sources.ts)

## Run locally

```sh
npm install
npm run dev
npx tsx scripts/check-model.ts   # print model results per scenario and block
```

Pushes to `main` deploy to GitHub Pages (`.github/workflows/deploy.yml`).

## Model in one paragraph

Daily weather from Fresno-area CIMIS normals plus heat waves; crop ET = ETo × Kc.
Each block has two soil layers inside the drip-wetted zone with a daily water and
salt balance (FAO-29 leaching, soil-specific leaching efficiency). Three strategies
(fixed calendar, ET-only, soil sensors) decide each day's water within pump
capacity. Yield = FAO-33 water factor (with a no-loss plateau) × Maas–Hoffman salt
factor (berry-growth weighted). The fixed calendar reproduces each block's
5-year history; the upside is the difference, valued at price − harvest/pack cost,
minus the system cost.
