// Daily two-layer soil water + salt balance for each block, under 3 irrigation strategies.
import {
  soils, layerDepthIn as LAYER_FULL_IN, wettedFraction, rootUptakeTop, water, wellECw, rhoades, dripRateInPerHr, pumpGpm,
  GAL_PER_ACRE_INCH, salinity, BUDBREAK, varieties, type Scenario,
} from '../data/assumptions'
import { blocks, type Block } from '../data/farm'
import { buildSeason, dayIndexOf, type Day } from './weather'

// Effective depth of each layer inside the drip-wetted soil volume.
const layerDepthIn = LAYER_FULL_IN * wettedFraction

export type StrategyId = 'fixed' | 'et' | 'sensor'

export const STRATEGIES: { id: StrategyId; name: string; short: string; desc: string }[] = [
  {
    id: 'fixed', name: 'Fixed calendar', short: 'Fixed',
    desc: 'What many ranches do today: the same hours each week for every block, set by the month. No sensors.',
  },
  {
    id: 'et', name: 'Weather (ET) only', short: 'ET only',
    desc: 'Replaces the water the vines used, from CIMIS weather data × a crop coefficient. Same for every block. No soil sensors.',
  },
  {
    id: 'sensor', name: 'Soil sensors (EC + moisture)', short: 'Sensors',
    desc: 'Each block is watered when its own probes say the root zone is drying, and gets extra water to flush salt when root-zone EC is too high.',
  },
]

export interface BlockDay {
  w1: number; w2: number // water in layer, inches
  ece1: number; ece2: number // saturated-paste salinity, dS/m
  theta1: number; theta2: number // volumetric water content
  ecb1: number; ecb2: number // bulk EC a probe would read, dS/m
  irr: number // inches applied
  drain: number // inches below root zone
  eta: number; etm: number
  ks: number // water stress factor 0..1
  reason: string
}

export interface BlockResult {
  block: Block
  days: BlockDay[]
}

export interface SimResult {
  strategy: StrategyId
  season: Day[]
  blocks: BlockResult[]
}

// ~40 in/season, in line with UC cost studies (36–44 ac-in by drip). Heavy in spring, a bit short at peak.
const FIXED_WEEKLY_IN = [0, 0, 0.4, 1.0, 1.5, 1.5, 1.5, 1.45, 1.2, 0.7, 0, 0]
const SENSOR_TRIGGER = 0.3 // refill when 30% of available water is used (before stress at p=0.45)

export function blockGpm(b: Block) {
  return (b.acres * dripRateInPerHr * GAL_PER_ACRE_INCH) / 60
}
export const PUMP_CAPACITY_GPM = pumpGpm.reduce((a, b) => a + b, 0)
export const HOURS_PER_DAY = 22

export function leachingRequirement(ecw = wellECw, ect = salinity.thresholdECe.expected) {
  return ecw / (5 * ect - ecw)
}

export function bulkEC(eceSat: number, theta: number, sat: number) {
  // pore water EC at current θ from the salt held at saturation
  const ecsw = (eceSat * sat) / Math.max(theta, 0.02)
  return ecsw * theta * (rhoades.a * theta + rhoades.b) + rhoades.ecs
}

interface State {
  w1: number; w2: number; m1: number; m2: number
  sinceIrrEtc: number
  preFlush: number // inches used for the pre-season salt flush
}

function rootZoneECe(ece1: number, ece2: number) {
  return rootUptakeTop * ece1 + (1 - rootUptakeTop) * ece2
}

export function simulate(strategy: StrategyId): SimResult {
  const season = buildSeason()
  const ect = salinity.thresholdECe.expected
  const lr = leachingRequirement()

  const states: State[] = blocks.map((b) => {
    const s = soils[b.soil]
    return {
      w1: s.fc * layerDepthIn,
      w2: s.fc * layerDepthIn,
      m1: b.initECeTop * s.sat * layerDepthIn,
      m2: b.initECeBottom * s.sat * layerDepthIn,
      sinceIrrEtc: 0,
      preFlush: 0,
    }
  })
  const out: BlockResult[] = blocks.map((block) => ({ block, days: [] }))

  const harvestOf = blocks.map((b) => varieties.find((v) => v.id === b.varietyId)!.harvest)

  season.forEach((day) => {
    // 1. Each block asks for water (inches) with an urgency and a reason.
    const asks = blocks.map((b, i) => {
      const s = soils[b.soil]
      const st = states[i]
      const fcIn = s.fc * layerDepthIn
      const taw = (s.fc - s.wp) * layerDepthIn * 2
      const depl = Math.max(0, fcIn - st.w1) + Math.max(0, fcIn - st.w2)
      const ece1 = st.m1 / (s.sat * layerDepthIn)
      const ece2 = st.m2 / (s.sat * layerDepthIn)
      const rz = rootZoneECe(ece1, ece2)
      let want = 0
      let reason = ''
      let urgency = depl / taw
      if (day.kc === 0) return { want: 0, urgency: 0, reason: 'Vines dormant' }
      if (strategy === 'fixed') {
        if (day.dow === 1 || day.dow === 3 || day.dow === 5) {
          want = FIXED_WEEKLY_IN[day.month] / 3
          reason = 'Calendar set (Mon/Wed/Fri)'
        }
      } else if (strategy === 'et') {
        if (day.dow === 1 || day.dow === 4) {
          want = st.sinceIrrEtc * 1.05
          reason = 'Replace crop ET since last set'
        }
      } else {
        // Leaching fraction: FAO-29 maintenance LR always; more (and more often) when the root zone is salty.
        const level = rz > ect || ece2 > ect + 0.5 ? 'high' : rz > 0.9 * ect ? 'watch' : 'ok'
        const lf = level === 'high' ? 0.3 : level === 'watch' ? Math.max(lr, 0.18) : rz < 0.6 * ect ? 0.05 : lr
        const postHarvest = day.date > harvestOf[i]
        const trigger = postHarvest ? water.p : level === 'high' ? 0.15 : SENSOR_TRIGGER
        const needsWater = depl > trigger * taw
        if (day.date < BUDBREAK && level !== 'ok' && st.preFlush < 9 && (day.dow === 1 || day.dow === 4)) {
          want = 1.5
          st.preFlush += want
          reason = `Pre-season salt flush: EC ${rz.toFixed(1)} dS/m before bud break, while vines use little water`
          urgency = 0.5
        } else if (needsWater && postHarvest) {
          want = depl * 0.8
          reason = `After harvest: refill 80% of the dry-down (UC practice), ${(depl / taw * 100).toFixed(0)}% used`
        } else if (needsWater) {
          want = depl / (1 - lf)
          const dry = `Root zone ${(depl / taw * 100).toFixed(0)}% dry`
          reason = level === 'high'
            ? `${dry}; EC ${rz.toFixed(1)} dS/m is above the ${ect.toFixed(1)} limit → refill + ${(lf * 100).toFixed(0)}% extra to flush salt`
            : level === 'watch'
              ? `${dry}; EC ${rz.toFixed(1)} dS/m is near the limit → refill + ${(lf * 100).toFixed(0)}% extra`
              : `${dry} → refill + ${(lf * 100).toFixed(0)}% maintenance leaching`
          if (level === 'high') urgency += 0.2
        } else {
          reason = `Moisture OK (${(depl / taw * 100).toFixed(0)}% used)` + (level === 'high' ? `; EC ${rz.toFixed(1)} high → flush at next set` : '')
        }
      }
      return { want, urgency, reason }
    })

    // 2. Pump capacity: share the day's pumping hours by urgency.
    let gpmHoursLeft = PUMP_CAPACITY_GPM * HOURS_PER_DAY
    const granted = new Array(blocks.length).fill(0)
    const order = asks.map((a, i) => ({ ...a, i })).sort((a, b) => b.urgency - a.urgency)
    for (const a of order) {
      if (a.want <= 0) continue
      const b = blocks[a.i]
      const hours = Math.min(a.want / dripRateInPerHr, HOURS_PER_DAY)
      const need = hours * blockGpm(b)
      const okHours = Math.min(hours, gpmHoursLeft / blockGpm(b))
      if (okHours < hours) asks[a.i].reason += ' (cut by pump capacity)'
      granted[a.i] = okHours * dripRateInPerHr
      gpmHoursLeft -= Math.min(need, okHours * blockGpm(b))
    }

    // 3. Water + salt balance.
    blocks.forEach((b, i) => {
      const s = soils[b.soil]
      const st = states[i]
      const fcIn = s.fc * layerDepthIn
      const wpIn = s.wp * layerDepthIn
      const taw = (s.fc - s.wp) * layerDepthIn * 2
      const irr = granted[i]
      // inputs to top layer
      st.w1 += irr + day.rain
      st.m1 += irr * wellECw // rain has ~0 salt
      let d1 = 0
      if (st.w1 > fcIn) {
        d1 = st.w1 - fcIn
        const moved = (s.leachEff * d1 * st.m1) / st.w1
        st.m1 -= moved
        st.m2 += moved
        st.w1 = fcIn
      }
      st.w2 += d1
      let d2 = 0
      if (st.w2 > fcIn) {
        d2 = st.w2 - fcIn
        const moved = (s.leachEff * d2 * st.m2) / st.w2
        st.m2 -= moved
        st.w2 = fcIn
      }
      // crop water use with FAO-56 stress factor
      const depl = fcIn - st.w1 + (fcIn - st.w2)
      const raw = water.p * taw
      const ks = depl <= raw ? 1 : Math.max(0, (taw - depl) / (taw - raw))
      const etm = day.etc
      const eta = etm * ks
      st.w1 = Math.max(wpIn, st.w1 - eta * rootUptakeTop)
      st.w2 = Math.max(wpIn, st.w2 - eta * (1 - rootUptakeTop))
      st.sinceIrrEtc = irr > 0 ? etm : st.sinceIrrEtc + etm

      const ece1 = st.m1 / (s.sat * layerDepthIn)
      const ece2 = st.m2 / (s.sat * layerDepthIn)
      const theta1 = st.w1 / layerDepthIn
      const theta2 = st.w2 / layerDepthIn
      out[i].days.push({
        w1: st.w1, w2: st.w2, ece1, ece2, theta1, theta2,
        ecb1: bulkEC(ece1, theta1, s.sat),
        ecb2: bulkEC(ece2, theta2, s.sat),
        irr, drain: d2, eta, etm, ks,
        reason: asks[i].reason,
      })
    })
  })

  return { strategy, season, blocks: out }
}

// ---------- Yield ----------

export interface YieldParams {
  slope: number
  threshold: number
  ky: number
  plateau: number
}

export function paramsFor(s: Scenario): YieldParams {
  return { slope: salinity.slope[s], threshold: salinity.thresholdECe[s], ky: water.ky[s], plateau: water.plateau[s] }
}

export interface BlockYield {
  relYield: number
  waterFactor: number
  saltFactor: number
  meanECe: number
  etRatio: number
  waterIn: number // season irrigation inches (to date)
}

// Relative yield (0..1) from bud break to harvest (or to `uptoIdx`, for the replay).
export function blockYield(br: BlockResult, season: Day[], p: YieldParams, uptoIdx = season.length - 1): BlockYield {
  const v = varieties.find((x) => x.id === br.block.varietyId)!
  const start = dayIndexOf(BUDBREAK)
  const harvestIdx = dayIndexOf(v.harvest)
  const end = Math.min(harvestIdx, uptoIdx)
  let eta = 0, etm = 0, ece = 0, n = 0, waterIn = 0
  for (let d = 0; d <= Math.min(uptoIdx, season.length - 1); d++) waterIn += br.days[d].irr
  // Salt during berry growth hurts about 3x more than during ripening (Stevens et al. 1999).
  const ripeningStart = harvestIdx - 40
  for (let d = start; d <= end; d++) {
    const x = br.days[d]
    eta += x.eta
    etm += x.etm
    const w = d < ripeningStart ? 3 : 1
    ece += w * rootZoneECe(x.ece1, x.ece2)
    n += w
  }
  const etRatio = etm > 0 ? eta / etm : 1
  const meanECe = n > 0 ? ece / n : rootZoneECe(br.days[0].ece1, br.days[0].ece2)
  const waterFactor = Math.max(0, 1 - p.ky * Math.max(0, (p.plateau - etRatio) / p.plateau))
  const saltFactor = Math.max(0, Math.min(1, 1 - (p.slope * Math.max(0, meanECe - p.threshold)) / 100))
  return { relYield: waterFactor * saltFactor, waterFactor, saltFactor, meanECe, etRatio, waterIn }
}

let cache: Record<StrategyId, SimResult> | null = null
export function allSims(): Record<StrategyId, SimResult> {
  if (!cache) cache = { fixed: simulate('fixed'), et: simulate('et'), sensor: simulate('sensor') }
  return cache
}
