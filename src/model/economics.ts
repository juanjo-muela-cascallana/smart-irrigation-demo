import { varieties, variableCostPerBox, systemCost, type Scenario } from '../data/assumptions'
import { HISTORY_YEARS, yearFactor, type Block } from '../data/farm'
import { mulberry32 } from './rng'
import { allSims, blockYield, paramsFor, type StrategyId } from './simulate'

export const variety = (id: string) => varieties.find((v) => v.id === id)!

export interface BlockEcon {
  block: Block
  history: { year: number; boxesPerAcre: number }[]
  baselineBoxesPerAcre: number // 5-year average
  potentialBoxesPerAcre: number
  rel: Record<StrategyId, number>
  boxesPerAcre: Record<StrategyId, number>
  extraBoxesPerAcre: number // sensor vs fixed
  marginPerBox: number
  upsideUsd: number // sensor vs fixed, whole block
  upsideVsEtUsd: number
  meanECe: Record<StrategyId, number>
  etRatio: Record<StrategyId, number>
  waterIn: Record<StrategyId, number>
}

export interface FarmEcon {
  scenario: Scenario
  blocks: BlockEcon[]
  acres: number
  grossUpsideUsd: number
  annualSystemCostUsd: number
  upfrontCostUsd: number
  netUpsideUsd: number
  paybackYears: number
  roi: number // net annual benefit / annual cost
  baselineRevenueUsd: number
}

const STRATS: StrategyId[] = ['fixed', 'et', 'sensor']

// Potential yield is set so that the fixed-calendar result equals the 5-year
// history: the history is assumed to come from the grower's current practice.
export function farmEconomics(scenario: Scenario, uptoIdx?: number): FarmEcon {
  const sims = allSims()
  const p = paramsFor(scenario)
  const out: BlockEcon[] = sims.fixed.blocks.map((br, i) => {
    const b = br.block
    const v = variety(b.varietyId)
    const ys = Object.fromEntries(
      STRATS.map((s) => [s, blockYield(sims[s].blocks[i], sims[s].season, p, uptoIdx)]),
    ) as Record<StrategyId, ReturnType<typeof blockYield>>
    // Full-season yields (for history and potential) use the expected parameters.
    const full = blockYield(br, sims.fixed.season, paramsFor('expected'))
    const avg = v.avgBoxesPerAcre.expected
    // Typical California block under current practice ~ 0.90 of potential.
    const potentialRef = avg / 0.9
    const rnd = mulberry32(77 + i)
    const history = HISTORY_YEARS.map((year) => ({
      year,
      boxesPerAcre: Math.round(potentialRef * full.relYield * yearFactor[year] * (0.96 + rnd() * 0.08)),
    }))
    const baseline = history.reduce((a, h) => a + h.boxesPerAcre, 0) / history.length
    const potential = baseline / ys.fixed.relYield
    const rel = Object.fromEntries(STRATS.map((s) => [s, ys[s].relYield])) as Record<StrategyId, number>
    const boxesPerAcre = Object.fromEntries(STRATS.map((s) => [s, potential * rel[s]])) as Record<StrategyId, number>
    const margin = v.pricePerBox[scenario] - variableCostPerBox[scenario]
    const extra = boxesPerAcre.sensor - boxesPerAcre.fixed
    return {
      block: b,
      history,
      baselineBoxesPerAcre: baseline,
      potentialBoxesPerAcre: potential,
      rel,
      boxesPerAcre,
      extraBoxesPerAcre: extra,
      marginPerBox: margin,
      upsideUsd: extra * b.acres * margin,
      upsideVsEtUsd: (boxesPerAcre.sensor - boxesPerAcre.et) * b.acres * margin,
      meanECe: Object.fromEntries(STRATS.map((s) => [s, ys[s].meanECe])) as Record<StrategyId, number>,
      etRatio: Object.fromEntries(STRATS.map((s) => [s, ys[s].etRatio])) as Record<StrategyId, number>,
      waterIn: Object.fromEntries(STRATS.map((s) => [s, ys[s].waterIn])) as Record<StrategyId, number>,
    }
  })
  const acres = out.reduce((a, b) => a + b.block.acres, 0)
  const c = systemCost
  const upfront =
    c.sensorStations * c.hardwarePerStation[scenario] +
    c.valveControllers * c.hardwarePerValve[scenario] +
    c.gateway[scenario] +
    acres * c.installPerAcre[scenario]
  const annual = upfront / c.hardwareLifeYears + acres * c.subscriptionPerAcreYr[scenario]
  const gross = out.reduce((a, b) => a + b.upsideUsd, 0)
  const net = gross - annual
  const yearlyCash = gross - acres * c.subscriptionPerAcreYr[scenario]
  const baselineRevenue = out.reduce(
    (a, b) => a + b.baselineBoxesPerAcre * b.block.acres * variety(b.block.varietyId).pricePerBox[scenario],
    0,
  )
  return {
    scenario,
    blocks: out,
    acres,
    grossUpsideUsd: gross,
    annualSystemCostUsd: annual,
    upfrontCostUsd: upfront,
    netUpsideUsd: net,
    paybackYears: yearlyCash > 0 ? upfront / yearlyCash : Infinity,
    roi: annual > 0 ? net / annual : 0,
    baselineRevenueUsd: baselineRevenue,
  }
}
