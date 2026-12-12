// Every model parameter lives here, with a source id (see sources.ts) and a
// conservative / expected / optimistic range where it matters for the upside.

export type Scenario = 'conservative' | 'expected' | 'optimistic'

export interface Ranged {
  conservative: number
  expected: number
  optimistic: number
  unit: string
  source: string[]
  note?: string
}

export const SCENARIOS: Scenario[] = ['conservative', 'expected', 'optimistic']

// ---------- Salinity response (Maas–Hoffman threshold–slope) ----------
export const salinity = {
  // Root-zone ECe (saturated paste) where grape yield starts to fall.
  // Conservative = salt-tolerant rootstock (less upside); optimistic = classic FAO-29 values.
  thresholdECe: {
    conservative: 3.3, expected: 2.2, optimistic: 1.5,
    unit: 'dS/m', source: ['zhang2002', 'maas1977', 'ayers1985'],
    note: 'Own-rooted Sultana (Thompson Seedless) 2.1–2.3 dS/m; FAO-29 grape 1.5 dS/m; Ramsey-type rootstocks up to 3.3.',
  } as Ranged,
  // % yield lost per dS/m above threshold.
  slope: {
    conservative: 5.7, expected: 9.0, optimistic: 9.6,
    unit: '% per dS/m', source: ['zhang2002', 'maas1977', 'ayers1985'],
    note: 'A steeper slope means salt hurts more, so managing it is worth more.',
  } as Ranged,
}

// ---------- Water-stress response (FAO-33) ----------
export const water = {
  ky: {
    conservative: 0.85, expected: 0.85, optimistic: 0.85,
    unit: '-', source: ['doorenbos1979'],
    note: 'FAO-33 season Ky for grape.',
  } as Ranged,
  // Thompson Seedless yield does not rise above 0.6–0.8 of full ETc (Williams et al. 2010),
  // so yield loss only starts below this ETa/ETc ratio.
  plateau: {
    conservative: 0.6, expected: 0.8, optimistic: 1.0,
    unit: 'ETa/ETc', source: ['williams2010'],
    note: 'No yield loss above this share of full crop water use.',
  } as Ranged,
  // Fraction of total available water that can be used before stress (FAO-56 p).
  p: 0.45,
}

// ---------- Leaching requirement (FAO-29) ----------
// LR = ECw / (5 * ECe_threshold - ECw)
export const leaching = { source: ['ayers1985'] }

// ---------- Climate (CIMIS, Fresno area, monthly ETo, inches) ----------
export const etoMonthlyIn = [0.9, 1.7, 3.3, 4.8, 6.7, 7.8, 8.0, 7.1, 5.3, 3.4, 1.4, 0.7] // ~51 in/yr
export const rainMonthlyIn = [2.2, 2.0, 1.9, 0.9, 0.4, 0.1, 0.0, 0.0, 0.1, 0.6, 1.1, 1.8]
export const climateSource = ['cimis']

// ---------- Table grape crop coefficient (by month, Mar..Oct) ----------
// Index 0 = Jan. Values outside the season are 0 (dormant).
export const kcMonthly = [0, 0, 0.2, 0.4, 0.7, 0.85, 0.95, 0.95, 0.8, 0.6, 0, 0]
export const kcSource = ['williams2003', 'williams2005']

// ---------- Irrigation water ----------
export const wellECw = 1.5 // dS/m — demo farm on the west side of the valley; inside the researched 0.5–2.0 range ('slight to moderate' for grapes, FAO-29)
export const wellSource = ['ayers1985']

// ---------- Soil (per texture) ----------
export interface Soil {
  name: string
  fc: number // field capacity, m3/m3
  wp: number // wilting point
  sat: number // saturation
  leachEff: number // leaching efficiency: share of drainage water that carries soil salt (FAO-29)
}
export const soils: Record<string, Soil> = {
  // Available water ≈ 1.4 / 1.9 / 2.2 in per ft of soil
  sandyLoam: { name: 'Sandy loam', fc: 0.20, wp: 0.08, sat: 0.41, leachEff: 0.9 },
  loam: { name: 'Loam', fc: 0.29, wp: 0.13, sat: 0.45, leachEff: 0.7 },
  clayLoam: { name: 'Clay loam', fc: 0.36, wp: 0.18, sat: 0.50, leachEff: 0.55 },
}
export const soilSource = ['ucceAwc']
export const layerDepthIn = 18 // two layers: 0-18 in (30 cm probe), 18-36 in (60 cm probe)
export const rootUptakeTop = 0.6 // share of ET taken from top layer
// Drip wets only part of the root zone, so the usable soil water buffer is smaller.
export const wettedFraction = 0.6
export const wettedSource = ['hanson2006']
// Heat waves (ETo multiplier) that a fixed calendar does not react to.
export const heatWaves = [
  { from: '2026-06-20', to: '2026-06-26', factor: 1.3 },
  { from: '2026-07-10', to: '2026-07-18', factor: 1.35 },
  { from: '2026-08-15', to: '2026-08-21', factor: 1.3 },
]

// ---------- Bulk EC (what a probe reads) from pore-water EC (Rhoades 1976) ----------
// ECb = ECsw * θ * (a θ + b) + ECs
export const rhoades = { a: 1.382, b: -0.093, ecs: 0.15, source: ['rhoades1976'] }

// ---------- Irrigation hardware ----------
export const dripRateInPerHr = 0.06
export const pumpGpm = [750, 750] // 2 pumps on one well
export const GAL_PER_ACRE_INCH = 27154

// ---------- Season ----------
export const SEASON_YEAR = 2026
export const SEASON_START = '2026-03-01'
export const SEASON_END = '2026-10-31'
export const BUDBREAK = '2026-03-20'
export const DEMO_TODAY = '2026-07-15'

// ---------- Economics ----------
export interface Variety {
  id: string
  name: string
  color: string // berry color, for the label only
  harvest: string // ISO date of main harvest
  avgBoxesPerAcre: Ranged // California average (19-lb box)
  pricePerBox: Ranged // FOB USD per 19-lb box
}

export const varieties: Variety[] = [
  {
    id: 'flame', name: 'Flame Seedless', color: 'red', harvest: '2026-06-25',
    avgBoxesPerAcre: { conservative: 1300, expected: 1300, optimistic: 1300, unit: 'boxes/acre', source: ['ucdavisFlame2018'] },
    pricePerBox: { conservative: 18, expected: 22, optimistic: 26, unit: 'USD/box', source: ['ctgc2022', 'ctgc2025'] },
  },
  {
    id: 'scarlet', name: 'Scarlet Royal', color: 'red', harvest: '2026-08-10',
    avgBoxesPerAcre: { conservative: 1600, expected: 1600, optimistic: 1600, unit: 'boxes/acre', source: ['ucdavisScarlet2018'] },
    pricePerBox: { conservative: 18, expected: 22, optimistic: 26, unit: 'USD/box', source: ['ctgc2022', 'ucdavisScarlet2018'] },
  },
  {
    id: 'sweetglobe', name: 'Sweet Globe', color: 'green', harvest: '2026-08-25',
    avgBoxesPerAcre: { conservative: 1600, expected: 1600, optimistic: 1600, unit: 'boxes/acre', source: ['assumption'], note: 'No published Sweet Globe yield found; set equal to Scarlet Royal.' },
    pricePerBox: { conservative: 22, expected: 27, optimistic: 32, unit: 'USD/box', source: ['ctgc2022', 'assumption'] },
  },
  {
    id: 'autumnking', name: 'Autumn King', color: 'green', harvest: '2026-09-25',
    avgBoxesPerAcre: { conservative: 1800, expected: 1800, optimistic: 1800, unit: 'boxes/acre', source: ['ucdavisAutumn2018'] },
    pricePerBox: { conservative: 19, expected: 24, optimistic: 29, unit: 'USD/box', source: ['ctgc2022', 'usdaams2025'] },
  },
]

// Cost to harvest, pack and sell one extra box (only extra boxes create extra cost).
export const variableCostPerBox: Ranged = {
  conservative: 12, expected: 10, optimistic: 8.5,
  unit: 'USD/box', source: ['ucdavisScarlet2018'],
  note: 'UC Davis 2018: harvest + pack + 9% commission ≈ $8.49/box, inflated to 2026.',
}

// Smart irrigation system cost for the 100-acre farm.
export const systemCost = {
  sensorStations: 40, // 5 per block, 2 depths each
  // Station = 2 × TEROS 12 ($258–450 each) + share of a data logger + cellular
  hardwarePerStation: { conservative: 1200, expected: 800, optimistic: 670, unit: 'USD/station', source: ['meterPrice'] } as Ranged,
  valveControllers: 8,
  hardwarePerValve: { conservative: 1200, expected: 900, optimistic: 700, unit: 'USD/valve', source: ['assumption'] } as Ranged,
  gateway: { conservative: 3000, expected: 2000, optimistic: 1500, unit: 'USD', source: ['assumption'] } as Ranged,
  installPerAcre: { conservative: 60, expected: 40, optimistic: 25, unit: 'USD/acre', source: ['sensoterra'] } as Ranged,
  subscriptionPerAcreYr: { conservative: 40, expected: 30, optimistic: 20, unit: 'USD/acre/yr', source: ['hortau', 'phytech', 'sare'] } as Ranged,
  hardwareLifeYears: 5,
}

export function pick(r: Ranged, s: Scenario): number {
  return r[s]
}
