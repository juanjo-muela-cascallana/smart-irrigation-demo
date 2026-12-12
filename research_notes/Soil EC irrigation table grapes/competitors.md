# Competitive landscape: soil EC/moisture sensing and smart irrigation for vineyards and table grapes (California / San Joaquin Valley focus)

Research date: 2026-12-11. Scope: US/California market, grapes. Vendor claims are marked **[VENDOR CLAIM]**. Figures from third-party aggregators are marked **[THIRD-PARTY]**. Many vendor price lists are not public, so several prices below are dated or come from aggregators. Check before quoting externally.

## Q1. Which companies sell soil EC/moisture probes or irrigation scheduling for vineyards, what do they measure, and do they automate valves/pumps?

### Takeaway
The market splits into five groups: (1) sensor hardware makers (METER, Sentek, IRROMETER, Acclima); (2) soil-sensor + agronomy SaaS (CropX, Semios); (3) plant- or canopy-based decision support (Phytech, SupPlant, Tule, now part of CropX, Ceres Imaging, Fruition Sciences); (4) automation/telemetry platforms that run valves and pumps (Hortau, WiseConn, Lindsay FieldNET, Netafim NetBeat, Jain Logic, Semios Hub); (5) public tools (UC CropManage). Few vendors combine soil EC sensing, a salinity decision, and closed-loop valve control in one product for drip grapes. CropX measures soil EC but positions it as monitoring, not as leaching scheduling.

### Cited Findings
**Soil-sensor + SaaS**
- CropX: soil sensors measure electrical conductivity (EC) in dS/m "representing the soil salinity level", plus moisture and temperature. CropX announced an "advanced fertilizer and salt monitoring capability" that aims to estimate pore-water salinity, not only bulk EC. — [CropX soil sensor info sheet](https://cropx.com/wp-content/uploads/2023/04/CropX-Soil-Sensor_Info-Sheet_EMAIL.pdf); [PR Newswire, CropX salt monitoring](https://prnewswire.com/il/news-releases/cropx-addresses-critical-soil-health-challenge---develops-advanced-fertilizer-and-salt-monitoring-capability-301232326.html)
- CropX acquired Tule Technologies in January 2023 to expand in California specialty crops and drip irrigation. Tule's device measures actual evapotranspiration (ET) of the whole field from above the canopy. — [PR Newswire, CropX acquires Tule](https://prnewswire.com/il/news-releases/cropx-acquires-tule-further-expands-in-california-with-new-solutions-for-specialty-crops-and-drip-irrigation-301734600.html); [CropX, Tule becomes part of CropX](https://cropx.com/es/?p=5217)
- CropX launched "CropX Vision" (March 2026), an AI tool that measures vineyard water stress from one photo, as an in-season alternative to the pressure chamber, built on Tule work. — [CropX press release, 2026-03-24](https://cropx.com/2026/03/24/ai-powered-cropx-vision-measuring-vineyard-water-stress/)
- Semios: irrigation offering covers per-acre ET, soil moisture, and 7-day irrigation forecasts. Soil moisture probes are 1 ft to 5 ft long, with installation and maintenance by Semios field services. Semios later "unified irrigation monitoring and automation in Semios Hub" (that is, it now adds control). Semios has a Fresno, CA office. — [Semios smart irrigation tools](https://info.semios.com/en/smart-irrigation-tools); [Semios soil moisture probes](https://semios.com/our-hardware/soil-moisture-probes/); [Semios blog, Hub automation](https://blog.semios.com/semios-unifies-irrigation-monitoring-automation-in-semios-hub-for-faster-more-consistent-control); [Wine Industry Network listing](https://www.wineindustrynetwork.com/c/semios)

**Plant / canopy based decision support**
- Phytech (vineyards): plant sensors for real-time growth and stress, "Plant Status", irrigation system monitoring, pressure maps, soil maps "from 6 depths", and an "Automation" feature ("Ensure execution. Save energy and labor"). The page does not state clearly that it actuates valves. More than 900 growers. Subscription model, no hardware investment. — [Phytech vineyards page](https://www.phytech.com/vineyards)
- SupPlant: irrigation scheduling from plant, soil, and weather sensors plus forecasts. Annual platform subscription; the vendor covers hardware, installation, and repair. Recommended density for vineyards: 1 plant unit per 10 ha (~25 ac). — [PIR South Australia, SupPlant](https://pir.sa.gov.au/research/agtech/find_solutions/products/supplant)
- Ceres Imaging: aerial/satellite imagery analytics (Oakland, CA). Partnership with Lindsay (Dec 2022) put Ceres imagery into FieldNET from 2023, with FieldNET data feeding Ceres analytics. — [PR Newswire, Lindsay–Ceres partnership](https://prnewswire.com/news-releases/lindsay-corporation-announces-partnership-with-ceres-imaging-301705648.html); [Farm Progress](https://www.farmprogress.com/technology/imaging-irrigation-firms-to-partner)
- Fruition Sciences (plant sap-flow, "plant-aware irrigation") ran a California Energy Commission study on wine grapes. — [CEC report CEC-500-2021-011](https://www.energy.ca.gov/publications/2021/energy-efficiency-and-water-savings-agriculture-innovative-plant-aware)

**Automation / telemetry (valve and pump control)**
- Hortau: field units let growers remotely start and stop pumps, open and close valves, and read flow meters and line pressure; also weather and alerts. Soil tension (tensiometer) based scheduling. — [USA Hops PDF on Hortau](https://www.usahops.org/img/blog_pdf/80.pdf); [Solar Impulse, Hortau complete service](https://solarimpulse.com/solutions-explorer/hortau-complete-service)
- Several CDFA SWEEP grant recipients (~$150k each) installed Hortau systems in California, including a vineyard. — [CDFA SWEEP 2015 Selected Projects](https://www.cdfa.ca.gov/oefi/sweep/docs/2015_Selected_Projects.pdf)
- WiseConn: Fresno-based irrigation automation company founded in 2006. Vineyard testimonials (for example a Napa grower) describe replacing manual valve operation with remote automation across blocks. — [CB Insights, WiseConn](https://www.cbinsights.com/company/wiseconn); [WiseConn testimonial, Roy Chapin](https://wiseconn.com/testimonials/roy-chapin-2/)
- Lindsay FieldNET: remote monitoring and control of irrigation, now with Ceres imagery. — [Ceres blog on Lindsay partnership](https://ceres.ai/blog/lindsay-corporation-announces-partnership-with-ceres-imaging)
- Netafim: publishes a table grapes irrigation/fertigation protocol and markets "control every vine" for grapes; sells NetBeat digital farming (price list exists, figures not extracted). — [Netafim table grapes protocol PDF](https://www.netafim.com/en/bynder/0C37650B-53F6-4BBE-9E3652DD7B839319-table-grapes-protocol.pdf); [Netafim USA grapes](https://www.netafimusa.com/en-au/agriculture/crop-solutions/grapes/); [Netafim digital farming price list](https://www.netafimusa.com/contentassets/677db02338ea4d9bb172fd3ce73b4020/digital-farming-price-list.pdf)
- Jain Logic (Jain Irrigation): controllers, sensors, and an irrigation scheduler based on forecast ET; launched for Australian horticulture (2019) with soil moisture, weather analytics, and an infiltration analytics tool. — [Scribd, JainLogic catalogue](https://www.scribd.com/document/718415098/JainLogic); [FreshPlaza](https://www.freshplaza.com/north-america/article/9105452/jain-launches-field-monitoring-solutions/)
- Verdi: wireless controllers that run valves, pumps, and drip lines from a phone. — [Farm Automation Today](https://www.farmautomationtoday.com/?p=60725)

**Hardware makers**
- METER Group TEROS 12: soil moisture (VWC), temperature, and EC sensor; data goes to ZENTRA Cloud. METER markets a viticulture solution. — [SelectScience, TEROS 12](https://www.selectscience.net/product/teros-12-advanced-soil-moisture-sensor-temperature-and-ec); [METER viticulture](https://metergroup.com/solutions/agriculture/viticulture/); [ZENTRA Cloud](https://metergroup.com/products/zentra-cloud/)
- Sentek Drill & Drop: multi-depth capacitance probe (moisture; TriSCAN variants add salinity), sold via Davis Instruments in the US. — [Davis Instruments, Sentek 24"](https://www.davisinstruments.com/products/sentek-drill-drop-soil-moisture-probe-24-60-cm); [NSW DPI, Drill & Drop TriSCAN SDI-12](https://www.agtech.dpi.nsw.gov.au/products/drill-drop-triscan-sdi-12-probe)

**Public tool**
- UC Cooperative Extension promotes CropManage, a free decision-support tool that uses flowmeter, tensiometer, and data-logger data. — [UC ANR Grape Day blog](https://ucanr.edu/blog/food-blog/article/grape-day-shows-san-joaquin-valley-growers-what-works-our-area-our-crops)
- USDA ARS project (May 2025–Apr 2026) studies satellite ET in table-grape vineyards near Madera to build an irrigation decision-support tool. — [USDA ARS project 448366](https://www.ars.usda.gov/research/project?accnNo=448366)

### Inferences
- Table grapes in the SJV have no clear category leader. Most vendor grape content is wine-grape (Napa/Sonoma/coast). This gives an opening for a table-grape-specific demo.
- The "sense + decide + actuate" loop exists, but usually as two products: a sensor/SaaS vendor (CropX, Phytech, SupPlant) plus an automation vendor (WiseConn, Hortau, FieldNET). Hortau and Semios Hub are the closest to one product.
- CropX (with Tule ET and Vision) is the most direct competitor for a soil EC + moisture story, because it already sells EC sensors in California.

### Gaps
- IRROMETER, Acclima, Rivulis (Manage), and Ceres pricing/feature details were not confirmed in this pass (search budget). IRROMETER sells Watermark granular-matrix sensors (soil tension, not EC) and Acclima sells TDR sensors with bulk EC. This is background knowledge, not sourced here; verify.
- No source confirmed whether Phytech or CropX actuate valves directly, or only integrate with controllers.
- No source found on Jain Logic or Rivulis deployments on US grapes.

## Q2. Pricing: hardware per probe/station, subscription per acre or per device, stations per acre

### Takeaway
Pricing is two models: (a) hardware + per-device annual fee (CropX ~$600–900 per sensor + $275–300/sensor/yr; METER ~$260–305 per TEROS 12 + ~$209/logger/yr), and (b) hardware-free per-acre subscriptions (Phytech ~$20/ac reported; Hortau $20–40/ac in early years). Typical density is about 1 station per 10–30 acres. Most vendors do not publish list prices.

### Cited Findings
| Vendor | Hardware | Subscription | Density | Source / reliability |
|---|---|---|---|---|
| CropX | $600 Basic / $699 Pro / $899 Deep sensor (older list) | from $275/sensor/yr | — | [The Spoon, CropX tag](https://thespoon.tech/tag/cropx) [THIRD-PARTY, date unclear] |
| CropX (2026) | Vertex V4 sensor $695 (another listing: $595) | $300/sensor/yr new and renewal | ~1 sensor per 25–30 ac; 3,000-ac grower ~$15k–30k/yr | [b2bsalestools CropX review 2026](https://b2bsalestools-com.pages.dev/tools/cropx/); [CropX vs Arable](https://b2bsalestools-com.pages.dev/compare/cropx-vs-arable/) [THIRD-PARTY, sources conflict on hardware price] |
| CropX model | hardware + annual subscription, not per acre | — | — | [PIR South Australia, CropX](https://pir.sa.gov.au/regions-and-support/programs-and-initiatives/agtech/agtech-solutions/products/cropx) |
| Tule (pre-acquisition, ~2020) | hardware included | $1,500 per sensor per growing season (data-as-a-service) | — | [UC Davis Research, Tule article](https://research.ucdavis.edu/?p=14223) [dated; may have changed after CropX deal] |
| METER TEROS 12 | $258 (5 m cable), $292 (10 m), $298 (15 m), $305 (20 m) | ZENTRA Cloud $199/logger/yr (fellowship price) | — | [METER G.A. Harris 2025 price list](https://library.metergroup.com/Sales%20and%20Support/G.A%20Harris%20Price%20List.pdf) [discounted fellowship sheet] |
| METER ZENTRA Cloud | — | $209 for base 12-month plan, hourly upload, one logger | — | [METER ZENTRA Cloud](https://metergroup.com/products/zentra-cloud/) |
| METER TEROS 12 (EU retail) | €373.90 | — | — | [iot-shop.de](https://iot-shop.de/en/shop/meter-teros12-meter-teros-12-advanced-soil-moisture-temperature-and-ec-sensor-7172) |
| Sentek Drill & Drop | 24"/60 cm: $1,250 list ($1,125 sale); 36"/90 cm: $1,575 list ($1,417.50 sale); install kit $700 list | — | — | [Davis 24"](https://www.davisinstruments.com/products/sentek-drill-drop-soil-moisture-probe-24-60-cm); [Davis 36"](https://www.davisinstruments.com/products/sentek-drill-drop-soil-moisture-probe-36-90-cm); [Davis install kit](https://www.davisinstruments.com/collections/weather/products/installation-kit-for-sentek-drill-and-drop-soil-moisture-sensors) |
| Phytech | no hardware cost | "$20 per acre" (as said by Phytech; not grape-specific, date not shown); per-acre base coverage + add-ons from 2024 renewals | — | [Farm Progress, "Checking a plant's pulse"](https://www.farmprogress.com/farm-operations/checking-a-plant-s-pulse-for-optimizing-yield); [Phytech vineyards](https://www.phytech.com/vineyards) |
| Hortau | equipment included | $20–40/ac for first 3 years (incl. equipment and monthly fees), expected to fall to $5–10/ac after; unclear if annual | — | [sp-edge.com Hortau profile](https://sp-edge.com/companies/97217) [THIRD-PARTY]; official: "contact vendor" per [GoodFirms](https://www.goodfirms.co/software/hortau) |
| SupPlant | vendor pays hardware, install, repair | annual subscription (no USD found) | 1 plant unit / 10 ha in vineyards | [PIR South Australia, SupPlant](https://pir.sa.gov.au/research/agtech/find_solutions/products/supplant) |
| Semios | installed and serviced by Semios | quote-based; ~2020 offer: free soil-moisture demo stations for 2 years to precision-farming customers | — | [Precision Farming Dealer / PrecisionAg](https://www.precisionag.com/market-watch/semios-offers-precision-farming-customers-free-soil-moisture-monitoring/) |
| Generic benchmark | — | soil moisture management for vineyards typically $50–200/ac/yr | — | [SARE project overview](https://projects.sare.org/?p=491320) |

### Inferences
- Rough cost for a 40-acre SJV table-grape block at 1 station per 20 ac (2 stations): CropX ~$1.2–1.8k hardware + ~$600/yr; Phytech-style per-acre ~$800/yr; Hortau ~$800–1,600/yr. Estimates only, based on the figures above.
- A demo that uses low-cost EC + moisture probes (TEROS 12 class, ~$260–300 each) can be priced below CropX per station. But the value case must cover valve automation, which competitors charge for separately.

### Gaps
- Netafim NetBeat, WiseConn, Lindsay FieldNET, Jain Logic, Rivulis, and Ceres Imaging USD prices were not found (Netafim PDF did not parse; others quote-based).
- No 2025–2026 official US list prices for Phytech or Hortau.
- No vendor-stated station density for table grapes in the SJV.

## Q3. Claimed results: yield, water, energy, ROI

### Takeaway
Most numbers are vendor claims, often from non-grape crops. The best grape-specific evidence is a California Energy Commission-funded study (Fruition Sciences, wine grapes) that reported ~61% water and energy savings, and a few grower anecdotes. I found no independent, published trial for any of these products on California table grapes.

### Cited Findings
- CropX: "over 40% water savings & 10% yield increase across different crops" **[VENDOR CLAIM, not grape-specific]**. 2025 brochure has a California citrus case: 68% less water use and 15% more yield **[VENDOR CLAIM]**. Earlier founder quote: water and energy savings "up to 25%" **[VENDOR CLAIM]**. — [Israel embassy article on CropX](https://embassies.gov.il/wellington/NewsAndEvents/Pages/Israeli-Company-Revolutionizes-Farm-Management.aspx); [CropX 2025 brochure](https://cropx.com/wp-content/uploads/2025/07/CropX-2025-Product-Brochure-v2.1-July-2025.pdf); [TechCrunch](https://techcrunch.com/?p=1173869)
- CropX, farmer-reported: Indiana side-by-side, nearly 28% less pumped water (row crops, not grapes). — [DTN Progressive Farmer, 2022](https://www.dtnpf.com/agriculture/web/ag/crops/article/2022/03/16/precision-wins-helping-lower-pumping)
- Tule: no published vineyard percentages found; a Ranch Systems/Tule case says water use and labor were "significantly reduced" **[VENDOR CLAIM, no numbers]**. — [CropX, Tule becomes part of CropX](https://cropx.com/es/?p=5217)
- Fruition Sciences plant-aware irrigation, 3 Northern California wine-grape sites, 1 season: ~325,354 gal/ac and 192.7 kWh/ac saved, ~61% average water and energy savings vs. control **[state-funded study, but the report notes findings come from the project proponent]**. — [CEC-500-2021-011](https://www.energy.ca.gov/sites/default/files/2021-05/CEC-500-2021-011.pdf); [2013 Fruition study](https://www.bewaterwise.com/assets/2013icp-fruitionsciences.pdf)
- SupPlant: an Australian table-grape grower (Talia Farms) says "we're getting 8 to 10 percent better water usage on average" **[GROWER ANECDOTE on vendor-listed page, Australia]**. — [PIR South Australia, SupPlant](https://pir.sa.gov.au/regions-and-support/programs-and-initiatives/agtech/agtech-solutions/products/supplant)
- Phytech: vineyard page claims "super fast ROI" and setup within 2 days, but no numbers **[VENDOR CLAIM]**. — [Phytech vineyards](https://www.phytech.com/vineyards)
- Table-grape case, Kern/Riverside (Anthony Vineyards): CDFA SWEEP grants 2016–2017 paid for flowmeters, irrigation monitoring stations, tensiometers, weather stations; the grower moved from weekly to daily soil moisture checks and reports lower water use (no % found in snippet; page blocked fetch). — [UC ANR Kern, Spotlight on SWEEP: Table Grapes](https://ucanr.edu/county/kern-county/spotlight-sweep-table-grapes)
- Independent academic: southern Italy study with sensor-supported irrigation decisions reported 10–17% water savings in grapes. — [Progressive Crop Consultant review](https://progressivecrop.com/?p=10371)
- Reference for regulated deficit irrigation: UC Davis Napa trial found 50% ET replacement best kept flavor and yield (wine grapes). — [UC Davis news](https://www.ucdavis.edu/food/news/coastal-grape-growers-can-use-less-water-during-drought)

### Inferences
- Defensible public claim range for grape sensor-based scheduling: about 8–25% water savings in commercial anecdotes and trials. Headline numbers of 40–68% come from vendors or plant-sap studies with control blocks that may have been over-irrigated.
- Table-grape value is mostly quality (berry size, color, shelf life, pack-out), not only yield. No competitor publishes table-grape pack-out results. That is a positioning gap.

### Gaps
- No ROI ($/acre payback) figure from any vendor for grapes.
- No independent (UC ANR) evaluation of CropX, Phytech, Hortau, SupPlant, or Semios on table grapes was found.
- Energy savings outside the CEC study were not quantified.

## Q4. Do any products manage salinity / leaching from soil EC? Market gaps

### Takeaway
Soil EC sensing is common (CropX, METER TEROS 12, Sentek TriSCAN). But I found no commercial product that uses soil EC to schedule leaching fractions or adjust drip valve run-times automatically for grapes. CropX comes closest with salt monitoring and pore-water salinity estimation, but as monitoring and alerts. This is the clearest gap for the demo, and salinity is a real SJV issue.

### Cited Findings
- CropX sensors report soil EC as salinity; CropX also developed a "fertilizer and salt monitoring capability" (pore-water salinity estimation). No source shows automatic leaching control. — [CropX info sheet](https://cropx.com/wp-content/uploads/2023/04/CropX-Soil-Sensor_Info-Sheet_EMAIL.pdf); [PR Newswire](https://prnewswire.com/il/news-releases/cropx-addresses-critical-soil-health-challenge---develops-advanced-fertilizer-and-salt-monitoring-capability-301232326.html)
- Extension guidance (UF/IFAS, citrus): soil EC from moisture sensors gives near-real-time data on whether salts or nutrients move below the root zone, which can guide irrigation timing. EC cannot identify which ion, and sensors do not replace soil tests. — [UF/IFAS AE618](https://ask.ifas.ufl.edu/publication/AE618)
- Under drip, salts move to the edge of the wetted bulb, so drip systems often need extra leaching, and areas with low rainfall need extra water each year. — [Aragüés, leaching fraction presentation (CSIC)](https://digital.csic.es/bitstream/10261/113262/1/AraguesR_2ndIntSalinitFor-2_2008.pdf)
- Research precedent: a Spanish strawberry study used a commercial sensor-based controller with EC sensors at 35 cm and reported minimal salt leaching below that depth. — [Precision Agriculture, Springer 2021](https://link.springer.com/article/10.1007/s11119-021-09787-x)
- Grape salinity thresholds: UC Cooperative Extension table gives irrigation-water EC of ~1.7 dS/m for ~10% yield loss, 2.7 dS/m for ~25%, 4.5 dS/m for ~50%. USDA-ARS reports grape yield loss starts above 3.3 dS/m (Ramsey rootstock) and 2.1 dS/m (Sultana/Thompson Seedless). — [UC ANR Chen Lab PDF](https://ucanr.edu/sites/ChenLab/files/398346.pdf); [USDA-ARS P2670](https://www.ars.usda.gov/arsuserfiles/20361500/pdf_pubs/P2670.pdf)
- Soil ECa mapping is used in California drip vineyards to manage variability, but not for leaching control. — [Precision Agriculture, Springer 2021](https://link.springer.com/article/10.1007/s11119-021-09787-x)

### Inferences
- Gaps the demo can address:
  1. Closed loop "EC + VWC → leaching decision → valve command" for drip table grapes. No vendor offers this as a feature, based on this search.
  2. Table-grape (Thompson Seedless/Sultana, Flame, Autumn King type) salinity thresholds built into the logic. Sultana has a low threshold (~2.1 dS/m).
  3. One vendor for sense + decide + actuate. Today growers usually combine CropX/Phytech with WiseConn/Hortau/FieldNET.
  4. Low hardware cost (TEROS 12 class ~$260–300) compared with CropX (~$600–900) or Sentek (~$1,100–1,600).
  5. Reporting for SGMA/groundwater limits and pack-out quality, which competitors do not show for table grapes.
- Main competitor risk: CropX already has EC sensors, Tule ET, and California sales. It could add leaching logic quickly.

### Gaps
- I did not confirm whether Sentek's IrriMAX software, Netafim NetBeat, or Hortau offer leaching-fraction recommendations. Check these before claiming "no one does this".
- No data found on how many SJV table-grape growers use sensors now (adoption rate).
