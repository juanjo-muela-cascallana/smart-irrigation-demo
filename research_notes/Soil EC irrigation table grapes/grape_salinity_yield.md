# Soil salinity (EC) and grapevine yield, with a focus on table grapes

Terminology used throughout:
- **ECe** = electrical conductivity of the soil saturated-paste extract (dS/m). All Maas-Hoffman / FAO thresholds use ECe.
- **ECw** = electrical conductivity of the irrigation water (dS/m).
- **ECa / ECb** = apparent / bulk soil EC measured in situ (EM38, TDR/FDR). It depends on water content, texture and temperature as well as salts, so it is NOT directly comparable with ECe without a calibration.
- Yield model (Maas & Hoffman 1977): Y_rel(%) = 100 - b x (ECe - a), where a = threshold ECe (dS/m) and b = slope (% yield loss per dS/m above a). Y_rel = 100 when ECe <= a.

Research note: several primary PDFs (FAO-61, UC Davis LAWR guideline page, Zhang et al. 2002 full text, Walker 2010 full text, Aragüés 2014 full text, Springer Irrigation Science 2022) could not be retrieved (403, paywall or binary PDF). Numbers from those items come from abstracts, search excerpts or secondary citations and are flagged.

## 1. Classic values: Maas & Hoffman (1977), Maas & Grattan (1999), FAO-29 (Ayers & Westcot 1985)

### Takeaway
The standard grape (Vitis spp.) parameters are a threshold ECe of 1.5 dS/m and a slope of 9.6 % per dS/m ("moderately sensitive"). FAO-29 gives 100/90/75/50/0 % yield potential at ECe 1.5/2.5/4.1/6.7/12 dS/m (ECw 1.0/1.7/2.7/4.5/7.9 dS/m). FAO-29 states that the grape value is based on vine growth, not yield.

### Cited Findings
- Maas & Hoffman (1977) table lists "Grape 1.5 9.6 MS": threshold ECe = 1.5 dS/m, slope = 9.6 %/dS/m, rating = moderately sensitive. Maas, E.V. & Hoffman, G.J. (1977). Crop salt tolerance – current assessment. J. Irrig. Drain. Div. ASCE 103(IR2):115–134 — values as reproduced in [LibreTexts, Irrigation Systems Management 7.04 Crop Salt Tolerance](https://workforce.libretexts.org/Bookshelves/Water_Systems_Technology/Irrigation_Systems_Management_(AET_021)/07%3A_Salinity_Management/7.04%3A_Crop_Salt_Tolerance) and [Aragüés et al. 2014 (CITA repository)](https://citarea.cita-aragon.es/bitstream/10532/2461/1/2014_016.pdf) (cites FAO threshold 1.5 dS/m and 9.6 % decline per unit ECe).
- FAO-29, Table 4 "Crop tolerance and yield potential of selected crops as influenced by irrigation water salinity (ECw) or soil salinity (ECe)", row Grape (Vitis sp.) — [Ayers, R.S. & Westcot, D.W. (1985). Water quality for agriculture. FAO Irrigation and Drainage Paper 29 Rev. 1](https://www.fao.org/4/t0234e/T0234E03.htm):

  | Yield potential | 100 % | 90 % | 75 % | 50 % | 0 % ("maximum") |
  |---|---|---|---|---|---|
  | ECe (dS/m) | 1.5 | 2.5 | 4.1 | 6.7 | 12 |
  | ECw (dS/m) | 1.0 | 1.7 | 2.7 | 4.5 | 7.9 |

  (Equivalently: 0/10/25/50/100 % yield reduction.)
- FAO-29 footnote 2: the ECe = 1.5 x ECw conversion assumes a 15–20 % leaching fraction and a 40-30-20-10 % water-uptake pattern by root-zone quarter; it assumes salts come only from irrigation water (a shallow saline water table breaks this) — [FAO-29](https://www.fao.org/4/t0234e/T0234E03.htm).
- FAO-29 footnote 10: fruit-crop data apply only where rootstocks that do not rapidly accumulate Na+ and Cl- are used, or where these ions do not dominate; otherwise specific-ion toxicity governs — [FAO-29](https://www.fao.org/4/t0234e/T0234E03.htm).
- FAO-29 footnote 11: grape tolerance is "based on growth and not on yield" — [FAO-29](https://www.fao.org/4/t0234e/T0234E03.htm).
- FAO-29 Equation 10: Y = 100 − b(ECe − a) — [FAO-29](https://www.fao.org/4/t0234e/T0234E03.htm).

### Inferences
- The FAO-29 points are consistent with a = 1.5 and b ≈ 9.6–10: (100−90)/(2.5−1.5) = 10 %/dS/m; (100−50)/(6.7−1.5) = 9.6 %/dS/m; zero yield at 1.5 + 100/9.6 ≈ 11.9 ≈ 12 dS/m.
- Maas & Grattan (1999) repeat the Maas-Hoffman grape entry (1.5 dS/m, 9.6 %); I could not open the chapter to confirm the exact wording (see Gaps).
- Because the FAO grape entry is based on growth of (probably own-rooted, older-cultivar) vines, it is a conservative ("pessimistic") prior for modern grafted table-grape blocks.

### Gaps
- Maas & Grattan (1999), "Crop yields as affected by salinity", in Skaggs & van Schilfgaarde (eds), Agricultural Drainage, Agron. Monogr. 38, ASA — full text not accessed; grape value assumed unchanged from Maas & Hoffman (1977).
- FAO-61 (Tanji & Kielen 2002, Agricultural drainage water management in arid and semi-arid areas) not accessed. The [USDA-ARS Salinity Lab PDF P2670](https://www.ars.usda.gov/arsuserfiles/20361500/pdf_pubs/P2670.pdf) downloaded but could not be parsed.

## 2. Updated field values and rootstock effects (Zhang et al. 2002; Walker et al.; Stevens & Walker; Spain)

### Takeaway
Australian long-term field data give higher thresholds than FAO: own-rooted Sultana (= Thompson Seedless) has a threshold ECe of 2.1–2.3 dS/m with a slope of 8.9–15 %/dS/m; tolerant scion-rootstock pairs such as Colombard on Ramsey reach 3.3 dS/m with a slope of 5.7 %/dS/m. The overall range across cultivars and rootstocks is threshold 1.8–4.0 dS/m and slope 2.3–15 %/dS/m.

### Cited Findings
- Zhang, X., Walker, R.R., Stevens, R.M. & Prior, L.D. (2002). Yield-salinity relationships of different grapevine (Vitis vinifera L.) scion-rootstock combinations. Australian Journal of Grape and Wine Research 8(3):150–156. DOI 10.1111/j.1755-0238.2002.tb00250.x — record at [UTAS Figshare](https://figshare.utas.edu.au/articles/journal_contribution/Yield-salinity_relationships_of_different_grapevine_Vitis_vinifera_L_scion-rootstock_combinations/22884869) and [DeepDyve](https://plosjournal.deepdyve.com/lp/wiley/yield-salinity-relationships-of-different-grapevine-vitis-vinifera-l-RgY09cSX4I). Three 5–6 year field data sets (Merbein, Dareton, Loxton), piecewise linear model. Abstract values:
  - Own-rooted Sultana, Merbein (Sunraysia): threshold ECe 2.3 ± 0.2 dS/m; slope 8.9 ± 1.2 %/dS/m.
  - Own-rooted Sultana, Dareton: threshold 2.1 ± 0.3 dS/m; slope 15.0 ± 2.0 %/dS/m (steeper slope attributed in part to a higher sodium adsorption ratio, SAR).
  - Rootstock R3 (with Sultana): threshold 3.0 dS/m; slope 12.4 %/dS/m.
  - Colombard on Ramsey, Loxton: threshold 3.3 ± 0.2 dS/m; slope 5.7 ± 0.4 %/dS/m ("a more tolerant combination").
  - Conclusion: significant scion x rootstock interaction in the yield-salinity response.
  - Caveat: these values come from abstract excerpts via search; the per-rootstock table (including a 4.3 % slope I could not assign) needs the full text.
- A later review summarises Zhang et al./Walker et al. (2002) as threshold ECe 1.8–4.0 dS/m and slope 2.3–15.0 %/dS/m depending on cultivar and rootstock, and argues that the FAO guideline values are too conservative — cited in [Urdanoz & Aragüés (CITA repository)](https://citarea.cita-aragon.es/bitstream/10532/2570/1/Urdanoz_three.pdf) (search excerpt).
- A 2022 Frontiers in Plant Science paper cites Vitis vinifera as moderately salt-sensitive with a yield threshold ECe of 2.6 dS/m, attributed to Walker et al. (2002) — [Frontiers in Plant Science 2022, DOI 10.3389/fpls.2022.866053](https://dx.doi.org/10.3389/fpls.2022.866053).
- Spain (Aragón): own-rooted Sultana vines showed a growth reduction of 9.3 % per dS/m ECe, similar to Maas-Hoffman, but a threshold 73 % higher (2.6 dS/m) — [Urdanoz, V. & Aragüés, R., CITA repository](https://citarea.cita-aragon.es/bitstream/10532/2570/1/Urdanoz_three.pdf) (search excerpt; growth, not yield).
- An Aragüés (2008) presentation gives a 90 % yield threshold of ECe 2.5 dS/m for grapevine — [Aragüés, R., 2nd Int. Salinity Forum 2008, CSIC](https://digital.csic.es/bitstream/10261/113262/1/AraguesR_2ndIntSalinitFor-2_2008.pdf).
- Walker, R.R., Blackmore, D.H. & Clingeleffer, P.R. (2003 review; search excerpt): Ramsey showed no yield reduction under moderate to high salinity, while own-rooted Sultana lost yield — [summary via search, BL catalogue](https://eld.bl.uk/catalog/100025053746_0x000001).
- Walker, R.R. & Blackmore, D.H. (2010?) compared Shiraz and Chardonnay on own roots and on Ramsey, 1103 Paulsen, 140 Ruggeri, K51-40, Schwarzmann, 101-14, Rupestris St. George and 1202 Couderc across irrigation-water salinities from low to moderate-high (AJGWR 16:243–257 per search). Shiraz own roots, K51-40 and 1202C carried risk of unacceptable juice/wine chloride at moderate–high salinity. A linked CSIRO report found linear relations between bloom petiole Cl- and harvest juice Cl- — [AGRIS record](https://agris.fao.org/search/en/records/65de710a0f3e94b9e5cf3726); [Wine Australia CSH 8 GW report](https://www.wineaustralia.com/getmedia/e1acd617-b43c-41eb-a76c-e586586c1ae1/CSH-8-GW).
- Walker, R.R., Blackmore, D.H. & Clingeleffer, P.R. (2014). Rootstock type determines tolerance of Chardonnay and Shiraz to long-term saline irrigation (AJGWR 20:496–506, DOI 10.1111/ajgw.12094 per my knowledge; check): own-rooted vines had low yields and high juice Cl and Na; Chardonnay on Ramsey and 1103 Paulsen yielded 11–12 kg/vine; Chardonnay on C5 and Shiraz on C7 had juice Cl and Na < 50 mg/L — [BL catalogue record](https://eld.bl.uk/catalog/100025053746_0x000001) (summary from search excerpt).
- Rootstock Cl- exclusion physiology: 140 Ruggeri is a strong Cl- excluder, by restricted Cl- loading into root xylem and lower root-to-shoot transport — [Tregeagle, J.M., Tisdall, J.M., Tester, M. & Walker, R.R. (2010). Cl– uptake, transport and accumulation in grapevine rootstocks of differing capacity for Cl–-exclusion. Functional Plant Biology 37:665–673](https://www.publish.csiro.au/fp/FP09300); [Gong et al. 2011, J. Exp. Bot. 62(3):989](https://academic.oup.com/jxb/article/62/3/989/476281).
- Ramsey and 1103 Paulsen show diminished Cl- exclusion with longer-term exposure to salinity; Ramsey has a higher salinity threshold than own-rooted Sultana (R.R. Walker conference presentation, INA Argentina, WalkerR2.pdf; the host did not resolve when I tried to fetch it; content from a search excerpt) — [WalkerR2.pdf](https://www.ina.gob.ar/cra/riego/fertirriego/pdf/conferencias/WalkerR2.pdf).
- A UC lecture (secondary) ranks 140 Ruggeri as a strong salt excluder, 1103P as yielding well with less exclusion, and Ramsey as yielding well with poor exclusion. It cites ~40 mM/L or ~4 dS/m as a soil salinity level considered toxic to grapevines — [eScholarship PDF](https://escholarship.org/content/qt4pz6p5bd/qt4pz6p5bd.pdf?t=rx2g2d) (search excerpt only).
- FAO-29 Table 14 lists grape rootstocks with higher Cl tolerance (Salt Creek 1613-3: Cle 40 me/L; Dog Ridge: 30 me/L) than V. vinifera cultivars grown on own roots (Thompson Seedless, Perlette: 20 me/L; Cardinal, Black Rose: 10 me/L) — [FAO-29 section 4](https://www.fao.org/4/t0234e/T0234E05.htm).

### Inferences
- Suggested parameter set for a yield model (ECe basis):

  | Scenario | Threshold a (dS/m ECe) | Slope b (%/dS/m) | Basis |
  |---|---|---|---|
  | Conservative | 1.5 | 9.6 (use up to 15 where SAR is high or own-rooted vines) | Maas & Hoffman 1977 / FAO-29; Dareton own-rooted Sultana slope |
  | Expected (own-rooted or moderate rootstock, e.g. Thompson/Sultana) | 2.2 (range 2.1–2.6) | 9 (range 8.9–9.6) | Zhang et al. 2002 Merbein; Urdanoz & Aragüés; Walker et al. 2002 per Frontiers 2022 |
  | Optimistic (salt-tolerant vigorous rootstock such as Ramsey, maybe 1103P/140Ru) | 3.3 (range 3.0–4.0) | 5.7 (range 2.3–6) | Colombard/Ramsey (Zhang et al. 2002); review range 1.8–4.0 / 2.3–15 |

- Rootstocks shift the threshold upward more consistently than they reduce the slope (R3: higher threshold but steeper slope). A model could treat the threshold shift as the main rootstock effect and keep the slope near 9–10 %/dS/m except for Ramsey-type stocks.
- California table grapes are commonly on Freedom, Harmony, 1103P, Ramsey or own roots. I found no field yield-salinity curve for Freedom or Harmony, so the "expected" set is the best default for these rootstocks.
- The Australian data are for Sultana (Thompson Seedless, a table/drying grape) and wine grapes. They give yield (fresh mass), not the marketable (pack-out) yield, which can be more sensitive.

### Gaps
- Full Zhang et al. (2002) table (all rootstocks, all sites) not accessed.
- No yield-salinity threshold/slope for Freedom, Harmony, 1103P alone, 140Ru or Paulsen 1103 on table-grape scions was found.
- Stevens & Walker papers (e.g. Stevens, R.M., Harvey, G., Partington, D.L. 2011, Irrigation of grapevines with saline water at different growth stages, Aust. J. Grape Wine Res.) were not reached, except the related Colombard study below.
- Grattan UC Davis salinity database / UC "water quality guidelines for trees and vines" page returned 403.

## 3. Table-grape field studies (Thompson/Sultana, Flame, Crimson, Autumn Royal, Ruby Seedless)

### Takeaway
Direct table-grape yield-vs-EC curves are rare. The best data are for Sultana/Thompson Seedless (Australia, Spain). Spanish work on Autumn Royal and Crimson Seedless dealt with soil salinisation under moderately saline drip water. Egyptian studies on Ruby and Flame Seedless report 10–15 % yield loss at soil EC 2.5–4 dS/m and 25–50 % at about 4.7 dS/m, but these sources are low quality. Salinity during berry development is about 3x more harmful than salinity during ripening.

### Cited Findings
- Sultana/Thompson Seedless (own roots): threshold ECe 2.1–2.3 dS/m, slope 8.9–15 %/dS/m (see Section 2) — [Zhang et al. 2002](https://figshare.utas.edu.au/articles/journal_contribution/Yield-salinity_relationships_of_different_grapevine_Vitis_vinifera_L_scion-rootstock_combinations/22884869).
- Spain, Aragón: Aragüés, R., Medina, E.T., Clavería, I., Martínez-Cob, A. & Faci, J. (2014). Regulated deficit irrigation, soil salinization and soil sodification in a table grape vineyard drip-irrigated with moderately saline waters. Agricultural Water Management 134:84–93 (DOI 10.1016/j.agwat.2013.11.019, from my knowledge; check). Three-year study on seedless table grapes Autumn Royal and Crimson Seedless under deficit irrigation with moderately saline water. It uses the FAO grape threshold of 1.5 dS/m and 9.6 % slope as the reference — [CITA repository PDF](https://citarea.cita-aragon.es/bitstream/10532/2461/1/2014_016.pdf). I could not open the full text, so I have no measured ECe or yield numbers.
- Irrigation-stage effect (Colombard, wine grape, Australia): saline irrigation at 3.5 dS/m reduced yield by 7 % when applied during berry development and by 3 % during ripening. The yield decline per dS/m of seasonal mean salinity was 7 %/dS/m in berry development, 3x the 2 %/dS/m in ripening — [Stevens, R.M., Harvey, G. et al. (1999). Irrigation of grapevines with saline water at different growth stages. Australian Journal of Agricultural Research 50(3):343](https://connectsci.au/cp/article/50/3/343/33292/Irrigation-of-grapevines-with-saline-water-at).
- Egypt, Ruby Seedless: soil EC 2.5–4 dS/m was linked to a 10–15 % production decrease, and damage at EC 4.7 dS/m gave a 25–50 % decrease (soil EC; method not clear) — [Egyptian journal article, EKB](https://journals.ekb.eg/article_174946_c1e0bcc7e4f513f6e2ad7c345260ba33.pdf) or [EKB article 101195](https://journals.ekb.eg/article_101195_941941ae71766da472cf238ad35d5250.pdf) (search excerpt; I could not confirm which of the two contains the text).
- Egypt, Flame Seedless: a 2025 Journal of Plant Production study tested treatments that reduce salinity damage, and measured yield, cluster weight and berry size. The abstract gives no EC-yield function — [J. Plant Production, EKB article 426073](https://jpp.journals.ekb.eg/article_426073.html).
- Monastrell (wine grape, Spain): three years of saline water did not harm vine performance — [search result, Irrigation Science 2022, DOI 10.1007/s00271-022-00795-x](https://link.springer.com/article/10.1007/s00271-022-00795-x) (not opened; attribution to that DOI not confirmed).
- FAO-29 groups Thompson Seedless and Perlette as more Cl-tolerant (Cle 20 me/L) than Cardinal and Black Rose (10 me/L) — [FAO-29](https://www.fao.org/4/t0234e/T0234E05.htm).

### Inferences
- For Flame Seedless, Crimson, Autumn King or Scarlet Royal, no variety-specific curve exists in the sources found. The Thompson/Sultana parameters (a ≈ 2.1–2.3, b ≈ 9–15) are the closest proxy. Cardinal-type cultivars may be more sensitive (lower Cl tolerance in FAO-29).
- A model should weight salinity more during bloom to veraison (berry development) than during ripening (about 3x by the Colombard data).
- Marketable yield of table grapes depends on berry size. Salinity affects bunch number, berry size and sugar (review statement found via search; primary source not identified). The loss of marketable yield is probably larger than the loss of total yield.

### Gaps
- No peer-reviewed yield-vs-ECe slope for Flame Seedless, Crimson Seedless, Autumn Royal, Red Globe or Superior was found for California, Chile or Israel.
- No quantitative data on salinity vs berry diameter or pack-out percentage was found.
- The Israeli study (Ben-Gurion University, "metabolic and physiological analysis reveals distinct salinity tolerance", [BGU CRIS](https://cris.bgu.ac.il/en/publications/metabolic-and-physiological-analysis-reveals-distinct-salinity-ti-2/)) appeared in the search but was not opened.

## 4. Chloride and sodium toxicity thresholds

### Takeaway
FAO-29 gives maximum root-zone chloride (Cle) of 10–20 me/L for own-rooted vinifera cultivars and 30–40 me/L for tolerant rootstocks. Under sprinklers, foliar injury occurs at Na or Cl > 3 to < 5 me/L in the water. Grape is boron-sensitive (0.5–0.75 mg/L).

### Cited Findings
- FAO-29 Table 14, "Chloride tolerance of some fruit crop cultivars and rootstocks" (maximum permissible Cl without leaf injury; me/L) — [FAO-29](https://www.fao.org/4/t0234e/T0234E05.htm):

  | Grape entry | Cle (root zone, saturation extract) | Clw (irrigation water) |
  |---|---|---|
  | Salt Creek 1613-3 (rootstock) | 40 | 27 |
  | Dog Ridge (rootstock) | 30 | 20 |
  | Thompson Seedless | 20 | 13.3 |
  | Perlette | 20 | 13.3 |
  | Cardinal | 10 | 6.7 |
  | Black Rose | 10 | 6.7 |

  Clw values assume a 15–20 % leaching fraction and ECe = 1.5 ECw; they apply to surface irrigation only. Sprinklers may cause leaf burn at much lower values. (1 me/L Cl = 35.45 mg/L.)
- FAO-29 Table 18: grape is in the most sensitive class for sprinkler foliar injury, with injury at Na+ or Cl- concentrations < 5 me/L — [FAO-29](https://www.fao.org/4/t0234e/T0234E05.htm).
- FAO-29 section 2.4.4: Na or Cl in sprinkler water above about 3 me/L causes leaf absorption and burn — [FAO-29](https://www.fao.org/4/t0234e/T0234E03.htm).
- FAO-29 Table 16: grape is "sensitive" to boron (0.5–0.75 mg/L in water) — [FAO-29](https://www.fao.org/4/t0234e/T0234E05.htm).
- Grape is not listed in FAO-29 Table 15 (tolerance to exchangeable sodium) — [FAO-29](https://www.fao.org/4/t0234e/T0234E05.htm).
- High SAR steepened the yield-salinity slope of own-rooted Sultana (15 vs 8.9 %/dS/m) — [Zhang et al. 2002](https://figshare.utas.edu.au/articles/journal_contribution/Yield-salinity_relationships_of_different_grapevine_Vitis_vinifera_L_scion-rootstock_combinations/22884869).
- Bloom petiole Cl- is linearly related to harvest juice Cl- in Chardonnay and Shiraz — [Wine Australia CSH 8 GW](https://www.wineaustralia.com/getmedia/e1acd617-b43c-41eb-a76c-e586586c1ae1/CSH-8-GW).
- Best Cl excluders kept juice Cl and Na < 50 mg/L under long-term saline irrigation (Chardonnay/C5, Shiraz/C7) — [Walker et al. 2014, BL record](https://eld.bl.uk/catalog/100025053746_0x000001).

### Inferences
- In mg/L: Cle 20 me/L ≈ 710 mg/L Cl (Thompson Seedless own roots); Cle 10 me/L ≈ 355 mg/L (Cardinal); Clw 13.3 me/L ≈ 470 mg/L; sprinkler limit 3 me/L ≈ 106 mg/L.
- For drip-irrigated table grapes, Cl toxicity is the main specific-ion risk. A model can add a toxicity flag when the root-zone Cl exceeds 10–20 me/L for own-rooted vines.

### Gaps
- No confirmed petiole/leaf Cl or Na diagnostic thresholds (% dry weight at bloom) were retrieved from a primary source. Common UC guidance (petiole Cl > 0.5 %, Na > 0.5 % as toxic) is from my background knowledge only and is NOT verified here.
- The Australian wine-export juice/wine Cl limit (often quoted as 606 mg/L Cl as NaCl ≈ 1 g/L) was not verified, and it is less relevant to table grapes.
- FAO-29 general Table 1 values for Cl and Na (surface vs sprinkler) were not cleanly extracted. The fetch tool output for "Table 6" was ambiguous, so I do not report it.

## 5. Bulk soil EC with sensors (EM38, TDR/FDR) related to vineyard yield or vigor

### Takeaway
EM38 ECa mapping is the main soil sensor use in precision viticulture (Bramley 2003). It shows spatial yield and vigor zones, but it mostly reflects texture and water. Studies show site-dependent, mixed correlations, and I found no published ECa-to-yield slope that could replace ECe-based thresholds.

### Cited Findings
- ECa is described as the main current use of soil sensing in precision viticulture, and it can map spatial yield patterns (citing Bramley 2003). ECa depends mainly on soil water content and electrolyte concentration. EM38 samples about the top 0.75 m (horizontal dipole) and 1.5 m (vertical dipole), while grape roots can go deeper — [Precision Agriculture 2011, DOI 10.1007/s11119-011-9220-y](https://link.springer.com/article/10.1007/s11119-011-9220-y).
- A 2021 review found few studies linking soil ECa and airborne NDVI to vine variability, with mixed results — [Precision Agriculture 2021, DOI 10.1007/s11119-021-09788-w](https://link.springer.com/article/10.1007/s11119-021-09788-w).
- Bordeaux: within-block vigor variability was mainly controlled by soil class; combined EMI and NDVI data helped to measure both — [eScholarship PDF](https://escholarship.org/content/qt2t70w418/qt2t70w418.pdf?t=qxbgdo).
- France: a mobile EM38 map was tested as a predictor of water-related vineyard variability, with results that changed by field — [HAL INRAE hal-02752796](https://hal.inrae.fr/hal-02752796).
- Spain: Urdanoz & Aragüés used EM38 readings in a commercial drip-irrigated Tempranillo vineyard over three years and related growth and leaf Na and Cl to soil salinity — [Urdanoz & Aragüés, "Three-year field response of drip-irrigated grapevine (Vitis vinifera L., cv. Tempranillo) to soil salinity", CITA repository](https://citarea.cita-aragon.es/bitstream/10532/2570/1/Urdanoz_three.pdf).
- Review of EM38 uses for soil parameters and sampling-point selection — [Heil & Schmidhalter 2017, Sensors, PMC5712893](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5712893/).

### Inferences
- A yield model that uses in-situ bulk EC (TDR/FDR/EM38) must first convert ECa/ECb to ECe (or to pore-water EC, ECp ≈ 2 x ECe as a rule of thumb) with a site-specific calibration that includes water content and temperature. Then it can apply the Section 1–2 parameters. Do not apply the 1.5 dS/m threshold to raw bulk EC.
- In non-saline vineyards, ECa zones mainly show texture and water-holding capacity. Yield correlation then comes from water supply, not salt stress.

### Gaps
- No ECa-ECe calibration equation for vineyard soils was retrieved (the Urdanoz paper probably contains one, but the PDF could not be read).
- Bramley (2003) original paper was not accessed. No r or R2 values for EM38 vs grape yield were found.
- No table-grape study (California, Chile) relating TDR/FDR bulk EC to yield was found.
