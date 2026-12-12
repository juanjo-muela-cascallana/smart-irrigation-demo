// Turns one simulated day into a valve + pump plan an irrigator can follow tonight.
import { dripRateInPerHr, pumpGpm } from '../data/assumptions'
import { blocks } from '../data/farm'
import { blockGpm, type SimResult } from './simulate'

export interface ValveRun {
  blockId: string
  blockName: string
  open: boolean
  inches: number
  hours: number
  start: number // hours after 20:00
  end: number
  pump: string
  reason: string
}

export interface DayPlan {
  runs: ValveRun[]
  pumps: { id: string; hours: number; peakGpm: number; capacity: number }[]
  totalAcreInches: number
}

const START_HOUR = 20 // start at 8 pm: off-peak power and less evaporation

export function fmtClock(hAfterStart: number) {
  const h = (START_HOUR + hAfterStart) % 24
  const hh = Math.floor(h)
  const mm = Math.round((h - hh) * 60)
  const adj = mm === 60 ? [hh + 1, 0] : [hh, mm]
  return `${String(adj[0] % 24).padStart(2, '0')}:${String(adj[1]).padStart(2, '0')}`
}

export function dayPlan(sim: SimResult, dayIdx: number): DayPlan {
  const items = sim.blocks.map((br) => ({ b: br.block, d: br.days[dayIdx] }))
  // Lanes: each pump can run as many blocks at once as its flow allows.
  const lanes: { pump: string; free: number; gpm: number }[] = []
  pumpGpm.forEach((cap, i) => {
    const perBlock = blockGpm(blocks[0])
    const n = Math.max(1, Math.floor(cap / perBlock))
    for (let k = 0; k < n; k++) lanes.push({ pump: `P${i + 1}`, free: 0, gpm: 0 })
  })
  const runs: ValveRun[] = []
  const sorted = [...items].sort((a, b) => b.d.irr - a.d.irr)
  for (const { b, d } of sorted) {
    if (d.irr <= 0.001) {
      runs.push({ blockId: b.id, blockName: b.name, open: false, inches: 0, hours: 0, start: 0, end: 0, pump: '—', reason: d.reason })
      continue
    }
    const hours = d.irr / dripRateInPerHr
    const lane = lanes.reduce((a, l) => (l.free < a.free ? l : a), lanes[0])
    const start = lane.free
    lane.free += hours
    lane.gpm = blockGpm(b)
    runs.push({ blockId: b.id, blockName: b.name, open: true, inches: d.irr, hours, start, end: start + hours, pump: lane.pump, reason: d.reason })
  }
  runs.sort((a, b) => a.blockId.localeCompare(b.blockId, undefined, { numeric: true }))
  const pumps = pumpGpm.map((cap, i) => {
    const id = `P${i + 1}`
    const mine = runs.filter((r) => r.pump === id)
    const hours = mine.reduce((m, r) => Math.max(m, r.end), 0)
    // peak flow: blocks running at the same time on this pump
    let peak = 0
    for (const r of mine) {
      const overlap = mine.filter((o) => o.start < r.end && o.end > r.start)
      const g = overlap.reduce((a, o) => a + blockGpm(blocks.find((x) => x.id === o.blockId)!), 0)
      peak = Math.max(peak, g)
    }
    return { id, hours, peakGpm: peak, capacity: cap }
  })
  const totalAcreInches = items.reduce((a, { b, d }) => a + d.irr * b.acres, 0)
  return { runs, pumps, totalAcreInches }
}
