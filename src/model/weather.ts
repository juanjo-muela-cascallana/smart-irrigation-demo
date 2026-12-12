import { etoMonthlyIn, rainMonthlyIn, kcMonthly, heatWaves, SEASON_START, SEASON_END } from '../data/assumptions'
import { mulberry32 } from './rng'

export interface Day {
  date: string // ISO
  month: number // 0..11
  eto: number // in/day
  rain: number // in/day
  kc: number
  etc: number // in/day, full-water crop ET
  dow: number // 0 = Sunday
  heat: boolean
}

function daysInMonth(y: number, m: number) {
  return new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
}

export function isoAdd(iso: string, days: number) {
  const d = new Date(iso + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

export function dayIndexOf(iso: string): number {
  const a = new Date(SEASON_START + 'T00:00:00Z').getTime()
  const b = new Date(iso + 'T00:00:00Z').getTime()
  return Math.round((b - a) / 86400000)
}

// Daily weather built from CIMIS monthly normals plus seeded day-to-day variation.
export function buildSeason(): Day[] {
  const rnd = mulberry32(2026)
  const out: Day[] = []
  let iso = SEASON_START
  while (iso <= SEASON_END) {
    const d = new Date(iso + 'T00:00:00Z')
    const y = d.getUTCFullYear()
    const m = d.getUTCMonth()
    const dim = daysInMonth(y, m)
    const hw = heatWaves.find((h) => iso >= h.from && iso <= h.to)
    const eto = (etoMonthlyIn[m] / dim) * (1 + (rnd() - 0.5) * 0.2) * (hw ? hw.factor : 1)
    // Rain: a few events per month that add up to about the monthly normal.
    const pRain = Math.min(0.25, rainMonthlyIn[m] / 4)
    const rain = rnd() < pRain ? (rainMonthlyIn[m] / Math.max(1, pRain * dim)) * (0.5 + rnd()) : 0
    const kc = kcMonthly[m]
    out.push({ date: iso, month: m, eto, rain, kc, etc: eto * kc, dow: d.getUTCDay(), heat: !!hw })
    iso = isoAdd(iso, 1)
  }
  return out
}
