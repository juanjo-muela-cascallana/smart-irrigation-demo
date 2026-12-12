# Smart Irrigation Demo — Product Spec (v0.1)

Status: Stages 1–3 complete — 2026-12-11. Live: https://juanjo-muela-cascallana.github.io/smart-irrigation-demo/
Values marked `[R]` are now cited in `src/data/assumptions.ts` and `docs/RESEARCH.md`.

## 1. Purpose

A self-serve web demo that shows a table-grape grower how soil IoT sensors
(electrical conductivity, moisture, temperature) drive a better irrigation
schedule, and how that schedule turns into **more marketable yield and money**.

The single most important output: **a credible USD yield upside per block and
per farm, net of system cost, with payback time.**

Data policy: agronomic relationships and prices come from published studies and
public statistics (cited). The farm, its layout, and its sensor readings are
synthetic demo data.

## 2. Design decisions

| # | Topic | Decision |
|---|-------|----------|
| 1 | Crop | Table grapes. Value = marketable boxes × price per box. |
| 2 | Region | California, San Joaquin Valley. USD, US units (acres, inches, boxes). |
| 3 | Farm | 100 acres, 8 irrigation blocks of ~12.5 acres. |
| 4 | Varieties | 2 blocks each: Flame Seedless (early red), Scarlet Royal (mid red), Autumn King (late green), Sweet Globe (green). |
| 5 | Yield history | 5 seasons (2021–2025) per block, boxes/acre, from California averages `[R]` plus block-level variation. |
| 6 | Sensors | 40 probes (5 per block) at 30 cm and 60 cm. Each reads bulk EC, volumetric water content, soil temperature (TEROS-12-class). |
| 7 | Irrigation | 1 well, 2 pumps, 1 main line, 8 drip valves (1 per block). Pump capacity limits how many blocks run at once. |
| 8 | Strategy | Compare 3 strategies side by side (see §4). |
| 9 | Value parts | Marketable yield gain + system cost and ROI. (Water/energy savings and quality premium are out of scope for v1.) |
| 10 | Time | "Today" view + season replay slider for 2026. |
| 11 | Delivery | Owner explores alone from a link: guided tour, mobile-friendly, English. |
| 12 | Brand | No brand. Title: "Smart Irrigation Demo". |
| 13 | Stack | Vite + React + TypeScript, static, all logic in the browser, GitHub Pages. |
| 14 | Repo | `smart-irrigation-demo` (public). |

## 3. Farm model

- **Blocks**: 8 polygons on a stylized map (not a real location). Each block has
  variety, acreage, soil texture, a baseline salinity level, and 5-year yield history.
- **Soil variability**: blocks differ in texture and salinity so the EC map is
  not uniform (e.g. 2 blocks with a saline/heavier soil zone).
- **Sensors**: 5 probe points per block × 2 depths. The EC heat map interpolates
  between probes (inverse-distance weighting).
- **Irrigation network**: well → pumps P1, P2 → main line → valves V1–V8 → drip
  laterals. Each valve has a flow rate; total open flow must not exceed pump capacity.

## 4. Strategies compared

1. **Fixed schedule (grower today)**: same hours per block per week, set by the calendar.
2. **ET-only**: water = crop evapotranspiration (CIMIS ETo × grape Kc `[R]`), no sensors.
3. **Sensor-based (the product)**: rules + simple optimizer.
   - Water need per block from ET, measured soil moisture, and root-zone EC.
   - If root-zone EC rises above the variety threshold `[R]`, add a leaching fraction `[R]`.
   - The optimizer fits block runs into pump capacity and ranks by urgency.
   - Every recommendation shows a plain-language reason
     ("Block 4: EC at 60 cm is 3.1 dS/m, above 1.5 threshold → +15% water to leach salts").

## 5. Yield and economic model

- **Salt-stress yield loss**: Maas–Hoffman style threshold-slope model for grapes
  (yield % = 100 − b × (ECe − threshold)) `[R]`.
- **Water-stress yield loss**: yield response to water deficit (e.g. FAO-33 Ky) `[R]`.
- **Conversion**: probe bulk EC → saturated paste ECe (via moisture/texture) `[R]`.
- **Baseline**: 5-year average yield per block.
- **Upside per block** = (yield under strategy − yield under fixed schedule) ×
  price per box `[R]` per variety.
- **Costs**: sensors, install, gateway, subscription `[R]` → annualized.
- **Outputs**: USD/acre, USD/farm, net of cost, payback years, with a
  conservative / expected / optimistic range.
- Every number on screen links to its source (citations panel).

## 6. Screens

1. **Overview / Today**: farm map (EC heat map, depth toggle 30/60 cm), sensors,
   pipes and valves (open/closed), pump load; today's valve plan with reasons.
2. **Season replay**: timeline slider over the 2026 season; map and cumulative
   yield upside update day by day.
3. **Strategy comparison**: 3 strategies side by side — water used, yield, USD.
4. **Economics**: upside per block and farm, ROI, payback, assumption sliders
   (price per box, system cost).
5. **History**: 5-year yield per block vs. the projected 2026 yield.
6. **Science & sources**: the research behind every assumption.
7. **Guided tour**: 6–8 steps that walk the owner through the story.

## 7. Plan

- **Stage 1 — Co-design**: done (this file).
- **Stage 2 — Research**: competitors (soil sensing / smart irrigation for
  vineyards); studies on EC ↔ yield (grapes first, any crop second); studies on
  irrigation ↔ soil EC (leaching, salinity). Output: `docs/RESEARCH.md` and
  `src/data/assumptions.ts` with cited values for every `[R]`.
- **Stage 3 — Build**: synthetic farm data, model, dashboard, tour, deploy to
  GitHub Pages.

## 8. Out of scope (v1)

Real sensor integration, user accounts, quality/pack-out premium, water and
energy savings, Spanish language, ML models.
