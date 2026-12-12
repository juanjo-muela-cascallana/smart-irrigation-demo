// Citations behind each assumption. Full discussion: docs/RESEARCH.md
export interface Source {
  label: string
  url?: string
}

export const sources: Record<string, Source> = {
  maas1977: { label: 'Maas & Hoffman (1977), grape salt tolerance: threshold 1.5 dS/m, slope 9.6 %/dS/m — as tabulated in FAO-29', url: 'https://www.fao.org/4/t0234e/T0234E03.htm' },
  ayers1985: { label: 'Ayers & Westcot (1985), FAO Irrigation & Drainage Paper 29: Water quality for agriculture (leaching requirement, LF tables)', url: 'https://www.fao.org/4/t0234e/T0234E02.htm' },
  zhang2002: { label: 'Zhang, Walker, Stevens & Prior (2002), Yield–salinity relationships of grapevine scion–rootstock combinations, Aust. J. Grape Wine Res. 8:150–156', url: 'https://figshare.utas.edu.au/articles/journal_contribution/Yield-salinity_relationships_of_different_grapevine_Vitis_vinifera_L_scion-rootstock_combinations/22884869' },
  stevens1999: { label: 'Stevens et al. (1999), Irrigation of grapevines with saline water at different growth stages (berry development ≈3× more sensitive)', url: 'https://connectsci.au/cp/article/50/3/343/33292/Irrigation-of-grapevines-with-saline-water-at' },
  doorenbos1979: { label: 'FAO-33 (Doorenbos & Kassam 1979) — grape yield response factor Ky = 0.85 (FAO crop information: grape)', url: 'https://www.fao.org/land-water/databases-and-software/crop-information/grape/fr/' },
  williams2010: { label: 'Williams, Grimes & Phene (2010), Thompson Seedless at fractions of ETc, Irrigation Science — yield plateaus at 0.6–0.8 ETc', url: 'https://link.springer.com/content/pdf/10.1007/s00271-009-0173-0.pdf' },
  williams2003: { label: 'Williams et al. (2003), Table grape crop coefficients from a weighing lysimeter, Irrigation Science', url: 'https://www.doi.org/10.1007/S00271-003-0067-5' },
  williams2005: { label: 'Williams & Ayars (2005), Crop coefficient vs canopy shade, UC Kearney (table grapes)', url: 'https://wineserver.ucdavis.edu/sites/g/files/dgvnsk2676/files/research-summaries/37%20crop%20coefficient%20and%20shade.pdf' },
  cimis: { label: 'CIMIS reference ET zones; Fresno-area monthly ETo (~51 in/yr)', url: 'https://cimis.water.ca.gov/content/pdf/cimisrefevapzones.pdf' },
  hanson2006: { label: 'Hanson, UC Davis — salinity under drip irrigation (salt builds at the wetted-zone edge)', url: 'https://ucanr.edu/sites/default/files/2011-06/111725.pdf' },
  ucceAwc: { label: 'UCCE Kern — available water by soil texture and vine root depth', url: 'https://ccfruitandnuts.ucanr.edu/sites/default/files/2011-03/82039.pdf' },
  rhoades1976: { label: 'Rhoades et al. (1976) bulk-EC model; METER application note on soil EC (Hilhorst 2000 conversion)', url: 'https://library.metergroup.com/Retired%20and%20Discontinued/Application%20Notes/18190%20Soil%20Electrical%20Conductivity_Web.pdf' },
  ucdavisFlame2018: { label: 'UC Davis (2018), Cost study: Flame Seedless table grapes, San Joaquin Valley', url: 'https://coststudyfiles.ucdavis.edu/uploads/cs_public/03/e8/03e8865f-2b6b-4859-90c6-84414cd9d3f4/2018tablegrapessjvflameseedlessfinaldraft.pdf' },
  ucdavisScarlet2018: { label: 'UC Davis (2018), Cost study: Scarlet Royal table grapes, San Joaquin Valley', url: 'https://coststudyfiles.ucdavis.edu/uploads/cs_public/a0/49/a049aa0b-6c15-4f16-b8d1-6f971a003d78/2018tablegrapessjvscarletroyalfinaldraft.pdf' },
  ucdavisAutumn2018: { label: 'UC Davis (2018), Cost study: Autumn King table grapes, San Joaquin Valley', url: 'https://coststudyfiles.ucdavis.edu/uploads/cs_public/be/c7/bec790f2-3cb8-4a07-ac0d-ccfdcb067bb8/2018tablegrapessjvautumnkingfinaldraft.pdf' },
  ctgc2022: { label: 'California Table Grape Commission, 2022 industry analysis (FOB price by variety)', url: 'https://www.uvadatavola.com/wp-content/uploads/2024/04/CTGC.2022-Industry-Analysis.04.27.2023.pdf' },
  ctgc2025: { label: 'California Table Grape Commission — 2024–25 crop value and shipments', url: 'https://www.grapesfromcalifornia.com/?p=1511' },
  usdaams2025: { label: 'USDA AMS FOB price review, Nov 2025 (Autumn King large–XL $28.95–32.95)', url: 'https://s3.amazonaws.com/barchart-news-store-prod/external_links/USDA/20251126-fvdfob.pdf' },
  nass2024: { label: 'USDA NASS California table grape yield 2022–2024 (9.33 / 7.83 / 8.52 t/ac)', url: 'https://esmis.nal.usda.gov/sites/default/release-files/zs25x846c/mc87rn20c/w37656321/ncit0525.pdf' },
  meterPrice: { label: 'METER Group price list — TEROS 12 $258–305 (retail ~$369–450)', url: 'https://library.metergroup.com/Sales%20and%20Support/G.A%20Harris%20Price%20List.pdf' },
  sensoterra: { label: 'Sensoterra — sensor network cost for California growers ($150–300/ac hardware)', url: 'https://www.sensoterra.com/news/smart-irrigation-for-california-berries/' },
  hortau: { label: 'Hortau subscription benchmark ($20–40/ac/yr, third-party profile)', url: 'https://sp-edge.com/companies/97217' },
  phytech: { label: 'Phytech subscription benchmark (~$20/ac)', url: 'https://www.farmprogress.com/farm-operations/checking-a-plant-s-pulse-for-optimizing-yield' },
  sare: { label: 'SARE — vineyard soil moisture management $50–200/ac/yr', url: 'https://projects.sare.org/?p=491320' },
  corwin2003: { label: 'Corwin et al. (2003), cotton yield vs apparent soil EC, San Joaquin Valley (r = 0.51), Agron. J. 95:352–364', url: 'https://www.ars.usda.gov/research/publications/publication/?seqNo115=132537' },
  datta2023: { label: 'Datta & Taghvaeian (2023), sensor-based irrigation review (water savings 1–38%, yields similar or larger)', url: 'https://digitalcommons.unl.edu/biosysengfacpub/849' },
  irrsci2024: { label: 'Irrigation Science (2024), Coonawarra wine grapes: up to 60% less water, similar yields', url: 'https://link.springer.com/article/10.1007/s00271-023-00866-7' },
  assumption: { label: 'Demo assumption — synthesized from the cited anchors; verify before external use' },
}
