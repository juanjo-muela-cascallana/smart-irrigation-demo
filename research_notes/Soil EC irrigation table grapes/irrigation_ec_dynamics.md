# Irrigation effects on soil EC and water status in drip-irrigated table grapes (San Joaquin Valley): formulas and parameters for a daily browser model

Legend for specificity tags used below:
- **[TG]** = table-grape-specific (Thompson Seedless, Flame, Crimson, Superior, etc.)
- **[G]** = generic grapevine (Vitis, any use)
- **[GEN]** = generic (any crop / any soil)

---

## 1. Leaching requirement, leaching fraction, and ECe vs ECw relations

### Takeaway
FAO-29 gives a steady-state concentration factor table (ECe = X·ECw, with X depending on LF) and the rule of thumb ECe ≈ 1.5·ECw and ECsw ≈ 2·ECe at LF 15–20%. Grape threshold is ECe 1.5 dS/m (ECw 1.0 dS/m) for 100% yield potential. Leaching fraction = drainage depth / applied depth = ECapplied / ECdrain (steady state).

### Cited Findings
- **LF definition [GEN]:** "The fraction of applied water that passes through the entire rooting depth and percolates below is called the leaching fraction (LF)." — [FAO-29 Rev.1, Ayers & Westcot 1985, ch. 2](https://www.fao.org/4/t0234e/T0234E02.htm)
- **LF salt-balance form [GEN]:** LF = EC_applied / EC_drain = D_drain / D_applied. Example: ECirrig 0.3 dS/m and target ECdrain 3 dS/m → LF = 0.10. — [METER Group, "Soil Electrical Conductivity: A Beginner's Guide to Measurements", app. note 18190-02 (2018)](https://library.metergroup.com/Retired%20and%20Discontinued/Application%20Notes/18190%20Soil%20Electrical%20Conductivity_Web.pdf)
- **Rain adjustment of applied EC [GEN]:** EC_applied = (D_rain·EC_rain + D_irrig·EC_irrig)/(D_rain + D_irrig) ≈ EC_irrig·D_irrig/(D_rain + D_irrig). Worked example: ECirrig 0.5 dS/m, Dirrig 20 cm, Drain 5 cm → ECapplied 0.4 dS/m; with ECdrain 4 dS/m → Ddrain 2.5 cm (LF 10%). — [METER 18190-02](https://library.metergroup.com/Retired%20and%20Discontinued/Application%20Notes/18190%20Soil%20Electrical%20Conductivity_Web.pdf)
- **Water-balance LF [GEN]:** LF (%) = 100 × (AW − ET) / AW (assumes no runoff). Under drip it "may underestimate leaching fractions": in field studies the water balance showed no leaching, but soil salinity around drip lines indicated LF ≈ 25%. — [Hanson, B., "Drip Irrigation and Soil Salinity", UC Davis LAWR presentation (UC ANR)](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **Rules of thumb at LF 15–20% [GEN]:** ECsw = 3·ECw (eq. 4); ECe = 1.5·ECw (eq. 5); ECsw = 2·ECe (eq. 6), i.e., ECe ≈ ½ of soil-water EC. — [FAO-29 ch. 2](https://www.fao.org/4/t0234e/T0234E02.htm); ECe = 1.5·ECw "assumes a 15–20 percent leaching fraction" — [FAO-29 ch. 2 (T0234E03)](https://www.fao.org/4/t0234e/T0234E03.htm)
- **FAO-29 Table 3 concentration factor X (ECe = ECw·X, eq. 8) [GEN]** — [FAO-29 ch. 2](https://www.fao.org/4/t0234e/T0234E02.htm):

  | LF | Applied water (% of ET) | X |
  |---|---|---|
  | 0.05 | 105.3 | 3.2 |
  | 0.10 | 111.1 | 2.1 |
  | 0.15 | 117.6 | 1.6 |
  | 0.20 | 125.0 | 1.3 |
  | 0.25 | 133.3 | 1.2 |
  | 0.30 | 142.9 | 1.0 |
  | 0.40 | 166.7 | 0.9 |
  | 0.50 | 200.0 | 0.8 |
  | 0.60 | 250.0 | 0.7 |
  | 0.70 | 333.3 | 0.6 |
  | 0.80 | 500.0 | 0.6 |

- **Root water uptake pattern assumed by FAO-29 [GEN]:** 40-30-20-10 by quarter of root zone for conventional irrigation; more frequent irrigation shifts uptake upward, typical pattern "60-30-7-3". — [FAO-29 ch. 2](https://www.fao.org/4/t0234e/T0234E02.htm)
- **LR (surface methods) [GEN]:** FAO-29 eq. (9) defines LR as "the minimum leaching requirement needed to control salts within the tolerance (ECe) of the crop with ordinary surface methods of irrigation"; the ECe used should be the value giving ≥ 90% yield. The equation itself is an image on the FAO web page; the widely cited form is LR = ECw / (5·ECe − ECw) (Rhoades 1974; the "5" obtained empirically). — [FAO-29 (T0234E03)](https://www.fao.org/4/t0234e/T0234E03.htm); [FAO salt equilibrium page citing Rhoades' empirical LR equation](https://www.fao.org/4/y4263e/y4263e0h.htm)
- **Grape salt tolerance (FAO-29 Table 4) [G]:** Yield potential 100% / 90% / 75% / 50% / 0% at ECe = 1.5 / 2.5 / 4.1 / 6.7 / 12 dS/m and ECw = 1.0 / 1.7 / 2.7 / 4.5 / 7.9 dS/m. Footnote: grape tolerance "is based on tree growth and not on yield." — [FAO-29 (T0234E03)](https://www.fao.org/4/t0234e/T0234E03.htm). Implied Maas–Hoffman slope ≈ 9.6 %/dS·m⁻¹ (from 100% at 1.5 to 50% at 6.7) — calculated, see Inferences.
- **Maas–Hoffman form [GEN]:** Yr = 100 − slope × (ECe − threshold); Hanson's chart lists Grape threshold 1.5 dS/m. — [Hanson, UC Davis presentation](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **Irrigation water guideline for grapes (FAO-29 Table 6) [G]:** ECw < 1.0 dS/m none; 1.0–2.7 slight-to-moderate; > 2.7 severe restriction. — [FAO-29 (T0234E03)](https://www.fao.org/4/t0234e/T0234E03.htm)
- **TDS conversion [GEN]:** TDS (ppm) = K × EC (dS/m); generalized K = 640 (EC < 5 dS/m), 800 (EC > 5); SJV drainage water K = 740 (EC < 5). — [Hanson, UC Davis presentation](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **When LF < 0.10 is needed [GEN]:** with good-quality water, inefficiencies in water application "will almost always" supply enough extra water to do the leaching. — [FAO-29 via search excerpt (T0234E03)](https://www.fao.org/4/T0234E/T0234E03.htm)

### Inferences
- For the demo, the steady-state relation ECe ≈ X(LF)·ECw can be linearly interpolated from Table 3 (no closed form was verified in this session).
- Example (SJV well water ECw 0.8 dS/m, grape threshold 1.5): LR (surface form) = 0.8/(5·1.5 − 0.8) = 0.8/6.7 ≈ 0.12. With ECe for 90% yield (2.5): 0.8/(12.5 − 0.8) ≈ 0.07.
- Grape slope from FAO-29 Table 4: (100 − 50)/(6.7 − 1.5) ≈ 9.6 %/(dS/m); Hanson's chart shows grape line reaching ~20% at ECe 5 dS/m, implying a steeper slope (~23 %/(dS/m)) — the two grape lines conflict; check against the Maas & Hoffman (1977) table (often quoted as threshold 1.5, slope 9.6).

### Gaps
- **Drip / high-frequency LR formula.** The commonly quoted FAO-29 drip form LR = ECw / (2·max ECe), where max ECe is the ECe at 0% yield (12 dS/m for grape), could not be confirmed from FAO text in this session because the equations on the FAO pages are images. A search-tool summary also proposed ECw/(2·ECe − ECw); this is unverified. Verify in FAO-29 section 2.4.2 / eq. 10 before use.
- No source found with a recommended numerical LF specifically for drip table grapes in the SJV. Hanson states that "No satisfactory method exists" to estimate LF under drip ([Hanson](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)).
- The UC ANR "salt leaching" page (ucanr.edu/site/fruit-nut-research-information-center/salt-leaching) returned HTTP 403.

---

## 2. Salt dynamics under drip: spatial pattern, winter leaching, time scale, SJV water quality

### Takeaway
Under drip, salinity is lowest beneath the emitter (close to ECw) and highest at the wetted-front edges and above buried lines. Winter rain moves edge salts back toward the root zone and partly leaches them. Pore-water EC pulses move through the profile over days to weeks.

### Cited Findings
- **Spatial pattern [GEN, row/tree crops]:** "Soil moisture is highest near drip lines and decreases with distance"; "Soil salinity is the smallest near drip lines and increases with distance"; "Salt accumulation occurs above buried drip lines". — [Hanson, "Drip Irrigation and Soil Salinity" (UC Davis)](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **Leaching under drip [GEN]:** "Soil salinity near drip lines reflects the salinity of the irrigation water"; "High levels of soil salinity occur near the edge of the wetted pattern"; "Leaching fraction decreases with horizontal distance from drip lines"; "No leaching occurs above buried drip lines (leaching fraction = 0)"; "Sufficient water must be applied for leaching (at least an amount equal to the crop water use)". — [Hanson](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **Measured ECe ranges in drip profiles [GEN]:** ECe contour maps show ~0.5–1.5 dS/m under the drip line and 4–7.5 dS/m at 20–25 in. lateral distance; with subsurface drip and saline shallow groundwater, 12 in. of applied water left a small low-salt bulb, 19 in. enlarged the < 1.5 dS/m zone. — [Hanson](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **Seasonal/winter effect [GEN, SDI row crop]:** In August, surface soil above SDI tape exceeded 10 dS/m, with 5–10 and 3–5 dS/m bands, < 1.5 dS/m at the tape. In March after "pre-plant sprinkle irrigation or rainfall," the profile was 2–4 dS/m at the edges and < 2 dS/m near the tape. — [Hanson](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **Effect of LF on yield (ECi 2.1 dS/m, drip) [GEN, vegetables]:** tomato relative yield 31/54/68/70/82/100% at LF 2/4/7/9/13/17%; lettuce 32→100% across the same LF range. — [Hanson](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **Localized leaching under drip [GEN]:** Little or no field-wide leaching by water balance, but considerable leaching around drip lines; actual LF can exceed the water-balance value because of the wetting pattern (Hanson, Hopmans & Šimůnek 2008, "Leaching with Subsurface Drip Irrigation under Saline, Shallow Groundwater Conditions", Vadose Zone J.). — [AGRIS record](https://agris.fao.org/search/en/records/65de33bb0f3e94b9e5cbded1)
- **Speed of EC change [GEN, sensor example]:** In GS3-derived pore-water EC after fertilization, the 10 cm depth rose from ~1 to ~3.2 dS/m and returned to baseline within ~10 days; the 30 cm peak (~4.7 dS/m) came ~10–15 days later; the 70 cm signal (~4 dS/m) persisted ~30 days. — [METER 18190-02, Application 3 (data from Stirzaker 2010)](https://library.metergroup.com/Retired%20and%20Discontinued/Application%20Notes/18190%20Soil%20Electrical%20Conductivity_Web.pdf) (values read from figure; approximate)
- **Salt sources [GEN]:** irrigation water, upward flow from saline shallow water table, fertilizers (short-term only). — [Hanson](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **SJV regional pattern [GEN]:** West-side SJV soils are finer and irrigation water is lower quality, with higher soil salinity than east-side sites; western Central Valley regions show lower yields "due to high groundwater salinity". — [search excerpts: UC ANR/eScholarship and MDPI Soil Systems 5:50](https://mdpi-res.com/d_attachment/soilsystems/soilsystems-05-00050/article_deploy/soilsystems-05-00050-v2.pdf)
- **SJV table grape practice [TG]:** UC cost studies (SJV South, 2018) model drip irrigation April–October, 80% ET deficit post-harvest, and nitrogen fertigation; they note that N in irrigation **well water** should be counted. — [UC Davis Cost & Return Studies, Table Grapes Flame Seedless SJV South 2018 (Fidelibus et al.)](http://coststudies.ucdavis.edu/)

### Inferences
- A one-bucket daily model can treat root-zone salt mass S (dS/m·mm) as: S(t+1) = S(t) + ECirr·I − ECsw·D, where D is drainage, and ECsw = S/θ·Zr. Rain adds water with EC ≈ 0. This gives the "days" time scale: the change in ECsw per event ≈ (ECirr·I − ECsw·D)/(θ·Zr).
- For a drip "wetted bulb" view, the demo can show two zones: near-emitter (ECsw → ECw·(1/LF_local), LF_local high) and edge zone (accumulation). Hanson's data support near-emitter ECe ≈ ECw and edge ECe 3–5× higher.
- Winter rain (Fresno ~10–11 in/yr, mostly Nov–Mar; not sourced here) is the main annual leaching event for SJV drip vineyards; the model should run Nov–Mar with rain-only inputs.

### Gaps
- **Typical SJV well water ECw values:** No primary source found in this session with measured east-side vs west-side well ECw. Commonly quoted east-side Kings/Kaweah groundwater is ~0.3–0.8 dS/m and west-side wells can exceed 1.5–3 dS/m, but these numbers are NOT verified here. Check CV-SALTS, GAMA (State Water Board), or UC ANR Pub. 3375 (Hanson, Grattan & Fulton, *Agricultural Salinity and Drainage*).
- No table-grape-specific measurement of salt distribution under drip was found; all spatial data above are from tomato/onion/plum/row crops.
- No direct measurement of "days to equilibrate root-zone EC after one irrigation" in grapes.

---

## 3. Converting sensor bulk EC (TEROS 12 / TDR) to pore water EC and ECe

### Takeaway
METER recommends Hilhorst (2000): σw = εw·σb/(εb − εσb=0), εσb=0 = 4.1, εw = 80.3 − 0.37(T − 20). Then σe = σw·θ/θs with θs = 1 − ρb/2.65. Combined: σe = 80·θ·σb/[θs(εb − 4.1)]. Accuracy is about ±20% only above 25% VWC.

### Cited Findings (all [GEN]) — source: [METER 18190-02](https://library.metergroup.com/Retired%20and%20Discontinued/Application%20Notes/18190%20Soil%20Electrical%20Conductivity_Web.pdf)
- **Eq. 1 (Hilhorst 2000):** σw = εw·σb / (εb − εσb=0). σw = pore-water EC (dS/m); σb = bulk EC measured by sensor (dS/m); εb = bulk real permittivity; εσb=0 = permittivity offset at σb = 0.
- **Eq. 2:** εw = 80.3 − 0.37·(Tsoil − 20), Tsoil in °C ("around 80").
- **Offset:** Hilhorst (2000) recommended εσb=0 = 4.1 as a generic offset; a per-soil calibration method exists and improves accuracy.
- **Accuracy limit:** "fair accuracy (± 20%) in soils and other growth media at high water content (above 25%)". At lower water content the denominator becomes small and errors grow. METER recommends computing σe when wet, then estimating σw at < 25% VWC by assuming salt stays in the soil: σw = σe·(θs/θ) (eq. 3).
- **Eq. 4:** θs = 1 − ρb/ρs, ρs = 2.65 Mg/m³ for mineral soil (e.g., ρb 1.33 → θs ≈ 0.5).
- **Eq. 5:** σe = σw·(θ/θs).
- **Eq. 6 (combined):** σe = 80·θ·σb / [θs·(εb − 4.1)].
- **Worked example (eq. 7):** ρb 1.33, θ 0.345, σb 0.3 dS/m, εb 20 → σe = 80·0.345·0.3 / [0.5·(20 − 4.1)] = 1.04 dS/m.
- Other models named but not given: "the Rhodes model and the Mualem and Friedman model."
- METER sensors used: GS3, TEROS 12, 5TE measure εb and σb nearly simultaneously in the same soil volume; all METER EC outputs are temperature corrected.
- **Soil salinity classes (USDA Handbook 60) used by METER:** ECe 0–2 (sensitive, e.g., bean), 2–4, 4–8, 8–16 dS/m (tolerant, barley).
- **Hilhorst citation:** Hilhorst, M.A. 2000. A pore water conductivity sensor. *Soil Sci. Soc. Am. J.* 64(6):1922–1925.
- **Coir-specific alternative (not for mineral soil):** σe = 0.5381·σp + 1.6493 after a modified Hilhorst offset. — [AGRIS record](https://agris.fao.org/search/en/providers/122436/records/67597e2bc7a957febdf8f2ee)

### Inferences
- **ECe ≈ ECpw/2 check:** From eq. 5, σe/σw = θ/θs. At field capacity in a loam (θ ≈ 0.25–0.30, θs ≈ 0.45–0.50), θ/θs ≈ 0.5–0.6, which agrees with FAO-29's ECsw ≈ 2·ECe. In sandy loam at FC (θ ≈ 0.15–0.20, θs ≈ 0.40–0.45) the ratio is lower (~0.4). The ratio is a function of VWC and texture, not a constant.
- For the demo the chain is: sensor (εb, σb, T, θ) → σw (Hilhorst) → σe = σw·θ/θs → compare with grape threshold ECe 1.5 dS/m.
- In the forward model direction (simulate sensor output from model state): σb = σw·(εb − 4.1)/εw, with εb from the inverse of Topp's equation for θ (Topp not sourced here).

### Gaps
- **Rhoades et al. (1989) model** was not retrieved in this session. From background knowledge (unverified here): ECb = [(θs + θws)²/θs]·ECws + (θ − θws)·ECw, with θws = 0.639θ + 0.011 and θs (solid-phase) = 0.023·(%clay) − 0.021 (Rhoades, Manteghi, Shouse & Alves 1989, SSSAJ 53:433–439). Verify before use.
- TEROS 12 manual-specific guidance (e.g., VWC threshold for valid pore-water EC) was not fetched.

---

## 4. Table grape water use: Kc, seasonal ETc, ETo for Fresno/Kern

### Takeaway
At the Kearney weighing lysimeter (Parlier), Thompson Seedless Kc rises roughly linearly with canopy shade from ~0.2 at budbreak to ~0.9–1.1 by early July; Kc is a linear function of percent shaded area. Seasonal ETc of fully irrigated Thompson Seedless was 574–829 mm. UC cost studies assume 36–44 acre-inches/yr applied in SJV table grapes.

### Cited Findings
- **Kc vs shade [TG, Thompson Seedless lysimeter, Kearney/Parlier]:** Williams & Ayars (2005), *Agric. For. Meteorol.* 132:201–211: water use increased almost linearly over the season, averaging 42 L/vine/day late season; Kc reached 0.9 in early July at ~800 degree-days; shaded area went from 0.8 m² (April) to 4.8 m² (early August) per vine; water use is a linear function of percent shaded area (better predictor than leaf area). Raising the canopy curtains increased water use from 42 to 60 L/vine/day and shaded area from 4.2 to 5.7 m². — [UC Davis V&E research summary #37](https://wineserver.ucdavis.edu/sites/g/files/dgvnsk2676/files/research-summaries/37%20crop%20coefficient%20and%20shade.pdf)
- **Shaded area vs Kc R² [TG]:** R² 0.95 for shaded area vs 0.87 for leaf area / LAI. — [search excerpt, Williams & Ayars 2005 via AGRIS](https://agris.fao.org/search/ar/records/65dfbb520f3e94b9e5dbc45a)
- **Kc range [TG]:** Kc increased from 0.9 to 1.3 as shade developed (Williams & Ayars); maximum Kc 0.87 (1990), 1.08 (1991), 0.98 (1992), 1.08 (1993) for mature vines (Williams et al. 2003, Irrig. Sci.). — [search excerpts; Springer DOI 10.1007/s00271-003-0067-5](https://www.doi.org/10.1007/S00271-003-0067-5)
- **Commercial Kc curve [TG, secondary]:** In a 1996 trial in two commercial Thompson Seedless vineyards, Kc increased from 0.14 at budbreak to 0.7 at berry set, then to 0.8 by mid-July and held until harvest. — [USPTO patent 10645881 citing Kearney values (secondary)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10645881)
- **Seasonal ETc [TG]:** Seasonal ETc of young to mature SJV grapevines ranges 200–800 mm. For the 1.0 ETc treatment of Thompson Seedless at Kearney, ETc was 574–829 mm across years; ETc of the 0.6 treatment ≈ 69% of the 1.0 treatment. — [Williams, Grimes & Phene 2010, Irrig. Sci. 28 (Springer)](https://link.springer.com/article/10.1007/s00271-009-0171-2); [companion paper](https://link.springer.com/content/pdf/10.1007/s00271-009-0173-0.pdf)
- **Applied water in practice [TG, SJV South]:** Flame Seedless: 36 acre-inches/yr applied (mature, yr 3+), drip, April–October, 80% ET post-harvest; Autumn King and Scarlet Royal: 44 acre-inches/yr. Water cost $12/acre-inch. Expected yield (Flame, yr 6+) 12.4 t/ac (1,300 boxes). — [UC Davis Cost & Return Studies 2018, SJV South table grapes](http://coststudies.ucdavis.edu/)
- **Superior Seedless, Israel [TG]:** Netzer et al. (Irrig. Sci. 2009, DOI 10.1007/s00271-008-0124-1): 6 seasons of lysimeter data; Kc = ETc/ETo modelled by a second-order polynomial of LAI (R² = 0.907); max LAI 4.2–6.2 m²/m²; high Kc explained by wide open-gable trellis. — [Springer](https://link.springer.com/article/10.1007/s00271-008-0124-1)
- **FAO grape crop page [G / TG]:** Ky by stage 0.2 (initial), 0.7 (development), 0.85 (mid), 0.4 (late); season Ky 0.85 (table grapes and raisins); root depth 1.5 m; initial Kc 0.3. Table layout was garbled in retrieval. — [FAO Land & Water, Grape](https://www.fao.org/land-water/databases-and-software/crop-information/grape/fr/)
- **CIMIS zones:** California has 18 ETo zones from long-term monthly averages; GIS metadata label Zone 15 as Northern & Southern San Joaquin Valley (Zone 14 label conflicts between layer exports). — [CIMIS Reference Evapotranspiration Zones PDF](https://cimis.water.ca.gov/content/pdf/cimisrefevapzones.pdf); [DWR GIS layer](https://gis.water.ca.gov/arcgis/rest/services/Climatology/i04_CIMIS_Reference_Evapotranspiration_Zones_v1999/MapServer/0)
- **Monthly ETo, Fresno/Parlier (secondary source) [GEN]:** Fresno Jan 0.9, Feb 1.7, Mar 3.3, Apr 4.8, May 6.7, Jun 7.8, Jul ~8.4 in; annual ≈ 51.0 in. Parlier Jan ≈ 1.0, Jul ≈ 7.6 in, annual ≈ 52.2 in. Source origin not stated and July Fresno value inconsistent (7.8 vs 8.4). — [Puddle-Stompers monthly ETo table (secondary)](https://puddle-stompers.com/waterwonk/monthly_eto.php)
- Fresno August ETo ≈ 7.1 in (worked example in a CIMIS-based landscape guide). — [UC/DWR "Guide to Estimating Irrigation Water Needs of Landscape Plantings"](https://pwds.oc.gov/sites/ocpwocds/files/2021-06/Guide%20to%20Estimating%20Irrigation%20Water%20Needs.pdf)

### Inferences
- Suggested default monthly Kc for a mature SJV table grape (open-gable or overhead trellis) built from the cited points: Mar 0.15–0.2 (budbreak), Apr 0.4, May 0.7 (berry set), Jun 0.85, Jul–Aug 0.9–1.0 (up to 1.1 for large canopies), Sep 0.8, Oct 0.6 (post-harvest, deficit 80% ET). This is a synthesis, not a published table.
- With ETo ≈ 51 in/yr (Fresno) and Apr–Oct ETo ≈ 45 in, an average in-season Kc ≈ 0.6–0.7 gives ETc ≈ 27–32 in (690–810 mm), consistent with Williams' 574–829 mm and below the 36–44 in applied in cost studies (implying ~10–25% extra for leaching/inefficiency).
- An alternative shade-based Kc: Kc ≈ k × (% shaded area). The slope k ≈ 0.017 per % shade (Williams & Ayars 2005) is widely quoted but was NOT confirmed in this session.

### Gaps
- Official CIMIS normal-year monthly ETo for Fresno State (#80) or Parlier (#39) could not be extracted (PDF download blocked/HTML-only). Pull daily data from the CIMIS API or the Zone table in CimisRefEvapZones.pdf.
- No published month-by-month Kc table for SJV table grapes was retrieved; full text of Williams et al. 2003 (Irrig. Sci. 22:11–18) and Williams & Ayars 2005 is needed.

---

## 5. Deficit irrigation effects on table grape yield and berry size

### Takeaway
FAO season Ky for table grapes is 0.85. In Thompson Seedless at Kearney, yield and berry weight increased up to 0.6–0.8 of ETc and then leveled off or fell. Moderate post-veraison RDI in Crimson Seedless (Spain) saved 6–24% water without total-yield loss, but severe or season-long deficit cut berry size.

### Cited Findings
- **Ky [TG]:** season Ky = 0.85 (table grapes and raisins); by stage 0.2 / 0.7 / 0.85 / 0.4. — [FAO grape crop page](https://www.fao.org/land-water/databases-and-software/crop-information/grape/fr/). Ky definition: relative yield loss = Ky × relative ET deficit (1 − Ya/Ym = Ky·(1 − ETa/ETm)). — [FAO IDP 66, ch. 2](https://fao.org/4/i2800e/i2800e02.pdf)
- **Perennials economics [GEN]:** For many perennials, maximum net return occurs below the water level for maximum yield. — [FAO IDP 66, ch. 4 (Fereres)](https://fao.org/4/i2800e/i2800e08.pdf)
- **Thompson Seedless, Kearney [TG]:** Williams, Grimes & Phene (2010, Irrig. Sci.): 8 treatments from no applied water to 1.4 × ETc; yield increased linearly up to 0.6–0.8 ETc and then leveled off or decreased; berry weight increased to the 0.8 treatment then leveled off; maximum yield at ETc of 550–700 mm; yield per unit applied water increased as applied water decreased. Over-irrigation can reduce reproductive growth through excess vegetative growth. In commercial Fowler and Delano vineyards, water above the 1.0 treatment did not increase berry size (Delano). — [Springer, s00271-009-0173-0](https://link.springer.com/content/pdf/10.1007/s00271-009-0173-0.pdf); [Springer, s00271-009-0171-2](https://link.springer.com/article/10.1007/s00271-009-0171-2) (from abstracts/search summaries)
- **Crimson Seedless & Autumn Royal, Ebro Valley, Spain (2007–2009) [TG]:** post-veraison RDI at 80% or 60% of net requirement saved ~6–8% and ~15% of seasonal water; Crimson yield at 60% was significantly lower than 80% in 2007 and 2008; berry quality not affected. — [CITA Aragón repository](https://citarea.cita-aragon.es/bitstream/10532/2679/1/2014_019autor.pdf)
- **Pinillos et al. 2016, Agric. Water Manage. 165:181–189 (Crimson) [TG]:** no negative effect of post-veraison deficit on berry size or total yield; earlier colour → more yield in first picks. — [RePEc](https://econpapers.repec.org/RePEc:eee:agiwat:v:165:y:2016:i:c:p:181-189)
- **Berríos et al. 2022 (Water) [TG, Crimson]:** RDI at 50% of control in non-critical post-veraison cut water 24%, total yield unaffected, berry weight and height somewhat lower; sustained deficit all season cut water 53–65% and reduced berry size more. — [search excerpt, CAS catalogue](https://katalog.lib.cas.cz/KNAV/EdsRecord/edsair,edsair.doi.dedup.....11262e6a2bf5898c2373eb8b167a18b7)
- **Murcia long-term study [TG]:** only severe deficit reduced berry size; irrigation could be cut ~30% without hurting berry physical quality. — [search excerpt; core.ac.uk](https://core.ac.uk/download/516795469.pdf)
- **SJV practice [TG]:** 80% ET post-harvest deficit for growth control; deficit 3–4 weeks pre-harvest "may" advance maturity but "should be used with caution". — [UC cost study, Flame Seedless SJV 2018](http://coststudies.ucdavis.edu/)

### Inferences
- A simple demo yield function: Yr_water = 1 − 0.85·(1 − ETa/ETc) (FAO), combined multiplicatively with Yr_salt = 1 − 0.096·max(0, ECe − 1.5). Williams' data suggest the FAO linear form overstates loss for 0.8–1.0 ETc in Thompson Seedless (plateau above 0.6–0.8), so a plateau at ETa/ETc ≥ 0.8 is defensible for table grapes.
- Berry size is the marketable-yield driver; stage-specific Ky (0.7 development / 0.85 mid-season vs 0.4 late) supports sparing water post-veraison, not pre-veraison.

### Gaps
- No Israeli table grape RDI yield numbers were retrieved.
- Marketable (packed box) yield vs total yield under RDI was not found in quantitative form.
- Exact per-treatment yields (t/ha) from Williams et al. 2010 were not extracted (Springer paywall redirect).

---

## 6. Soil water holding capacity by texture and grape root depth

### Takeaway
Plant-available water is ~1.25–1.75 in/ft for sandy loam, ~1.5–2.3 in/ft for loam, ~1.75–2.5 in/ft for clay loam. A UCCE vineyard table pairs these with grape root depths of ~3.3–4.5 ft. FAO lists grape root depth as 1.5 m.

### Cited Findings
- **UC ANR plant-available water (Schwankl & Prichard, UC drought management) [GEN]:** sandy loam 1.25–1.75 in/ft; loam and very fine sandy loam 1.50–2.30 in/ft; clay loam 1.75–2.50 in/ft. — [UC ANR search excerpt](https://www.ucanr.edu/node/112737/printable/print) (exact source page not opened; verify)
- **UCCE Kern vineyard table (Blake Sanden) [G]:** sand 1.0 in/ft over 4.5 ft root depth; sandy loam 1.6 in/ft over 3.5 ft; loam 1.9 in/ft over 3.5 ft; clay 2.3 in/ft over 3.3 ft. Available water = θFC − θPWP. — [UC ANR search excerpt (ccfruitandnuts.ucanr.edu)](https://ccfruitandnuts.ucanr.edu/sites/default/files/2011-03/82039.pdf) (exact source document not opened; verify)
- **UC IPM generic [GEN]:** sand 1.0, sandy loam 1.5, loam/silt loam/clay 2.2 in/ft. — [UC IPM figure](https://ipm.ucanr.edu/PMG/FIG/pot-f17.html)
- **FAO grape root depth [G]:** 1.5 m. — [FAO grape crop page](https://www.fao.org/land-water/databases-and-software/crop-information/grape/fr/)
- **Drip wetting volume [GEN]:** Drip root density is concentrated in the wetted area around emitters, with low root density outside the wetted zone. — [Hanson](https://ucanr.edu/sites/default/files/2011-06/111725.pdf)
- **Cover fraction [G]:** vineyard ground shade ranges from ~10% (small vase vines, La Mancha) to ~30% (3 m row VSP) to > 90% (overhead arbor). — [UC Davis V&E summary #37](https://wineserver.ucdavis.edu/sites/g/files/dgvnsk2676/files/research-summaries/37%20crop%20coefficient%20and%20shade.pdf)

### Inferences
- Suggested demo defaults (TAW = AWC × Zr, drip effective root depth 0.9–1.2 m i.e. ~3–4 ft):
  - Sandy loam: AWC 1.5 in/ft (125 mm/m), θFC ≈ 0.18–0.20, θPWP ≈ 0.08, θs ≈ 0.41–0.43 → TAW ≈ 5.3 in over 3.5 ft.
  - Loam: 1.9 in/ft (158 mm/m), θFC ≈ 0.27–0.30, θPWP ≈ 0.12–0.14, θs ≈ 0.45 → TAW ≈ 6.7 in over 3.5 ft.
  - Clay loam: 2.1 in/ft (175 mm/m), θFC ≈ 0.32–0.36, θPWP ≈ 0.18–0.20, θs ≈ 0.48 → TAW ≈ 7 in over 3.3 ft.
  (θ values are typical textbook numbers, not sourced in this session; the AWC values are from the cited UC ranges.)
- Under drip only a fraction of the area is wetted; a demo can scale TAW by a wetted fraction (e.g., 0.3–0.5) to get the effective reservoir, which explains the fast (days) response of sensor VWC and EC near emitters.
- Daily water balance (FAO-56 style): Dr(t) = Dr(t−1) − P − I + ETc·Ks; drainage D = max(0, −Dr) when the bucket exceeds FC; Ks = (TAW − Dr)/((1 − p)·TAW) when Dr > p·TAW, with p ≈ 0.35–0.45 for grape (FAO-56 Table 22 value not verified in this session).

### Gaps
- FAO-56 grape values (Kc ini/mid/end, p, Zr range) were not retrieved in this session.
- Exact URLs for the Sanden and Schwankl/Prichard tables need confirmation; the values come from search excerpts.
- Measured root depth distribution of SJV drip table grapes (e.g., % roots in top 60 cm) not found.
