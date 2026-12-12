// Synthetic demo farm: 100 acres, 8 drip blocks, 1 well with 2 pumps.
// Layout units are SVG pixels on a 1000 x 640 canvas (not a real location).
import { mulberry32 } from '../model/rng'

export interface Probe {
  id: string
  x: number
  y: number
}

export interface Block {
  id: string
  name: string
  varietyId: string
  acres: number
  soil: 'sandyLoam' | 'loam' | 'clayLoam'
  // Starting root-zone salinity after winter rain (saturated paste ECe, dS/m)
  initECeTop: number
  initECeBottom: number
  polygon: [number, number][]
  valve: [number, number]
  probes: Probe[]
}

const N_TOP = 40
const N_BOTTOM = 300
const S_TOP = 340
const S_BOTTOM = 600
const MAIN_Y = 320

const cols = [
  [110, 320],
  [330, 540],
  [550, 760],
  [770, 975],
]

interface BlockSeed {
  name: string
  varietyId: string
  acres: number
  soil: Block['soil']
  top: number
  bottom: number
}

const seeds: BlockSeed[] = [
  { name: 'Block 1', varietyId: 'flame', acres: 12.0, soil: 'sandyLoam', top: 1.2, bottom: 1.8 },
  { name: 'Block 2', varietyId: 'flame', acres: 13.0, soil: 'loam', top: 1.6, bottom: 2.2 },
  { name: 'Block 3', varietyId: 'scarlet', acres: 12.5, soil: 'loam', top: 1.8, bottom: 2.5 },
  { name: 'Block 4', varietyId: 'scarlet', acres: 12.5, soil: 'clayLoam', top: 2.9, bottom: 3.8 },
  { name: 'Block 5', varietyId: 'sweetglobe', acres: 13.0, soil: 'sandyLoam', top: 1.4, bottom: 2.0 },
  { name: 'Block 6', varietyId: 'sweetglobe', acres: 12.0, soil: 'loam', top: 2.2, bottom: 3.0 },
  { name: 'Block 7', varietyId: 'autumnking', acres: 12.5, soil: 'clayLoam', top: 2.7, bottom: 3.6 },
  { name: 'Block 8', varietyId: 'autumnking', acres: 12.5, soil: 'loam', top: 1.7, bottom: 2.4 },
]

function makeBlock(i: number, s: BlockSeed): Block {
  const north = i < 4
  const [x0, x1] = cols[i % 4]
  const y0 = north ? N_TOP : S_TOP
  const y1 = north ? N_BOTTOM : S_BOTTOM
  // Slightly irregular outer edges so it looks like a real ranch.
  const wob = (k: number) => ((i * 37 + k * 13) % 17) - 8
  const polygon: [number, number][] = north
    ? [[x0, y0 + wob(1)], [x1, y0 + wob(2)], [x1, y1], [x0, y1]]
    : [[x0, y0], [x1, y0], [x1, y1 + wob(3)], [x0, y1 + wob(4)]]
  const rnd = mulberry32(1000 + i)
  const cx = (x0 + x1) / 2
  const cy = (y0 + y1) / 2
  const dx = (x1 - x0) * 0.3
  const dy = (y1 - y0) * 0.3
  const pts: [number, number][] = [[cx, cy], [cx - dx, cy - dy], [cx + dx, cy - dy], [cx - dx, cy + dy], [cx + dx, cy + dy]]
  const probes = pts.map(([px, py], k) => ({
    id: `S${i + 1}.${k + 1}`,
    x: px + (rnd() - 0.5) * 30,
    y: py + (rnd() - 0.5) * 24,
  }))
  return {
    id: `B${i + 1}`,
    name: s.name,
    varietyId: s.varietyId,
    acres: s.acres,
    soil: s.soil,
    initECeTop: s.top,
    initECeBottom: s.bottom,
    polygon,
    valve: [cx, north ? N_BOTTOM + 8 : S_TOP - 8],
    probes,
  }
}

export const blocks: Block[] = seeds.map((s, i) => makeBlock(i, s))

export const layout = {
  width: 1000,
  height: 640,
  mainY: MAIN_Y,
  well: [50, MAIN_Y] as [number, number],
  pumps: [
    { id: 'P1', x: 50, y: MAIN_Y - 34 },
    { id: 'P2', x: 50, y: MAIN_Y + 34 },
  ],
}

export const HISTORY_YEARS = [2021, 2022, 2023, 2024, 2025]
// Season-wide factors (weather, market): 2023 was a cool, wet, late year in California.
export const yearFactor: Record<number, number> = { 2021: 1.0, 2022: 0.96, 2023: 0.88, 2024: 1.04, 2025: 0.99 }
