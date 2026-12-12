// Prints the model results per scenario and per block. Run: npx tsx scripts/check-model.ts
import { farmEconomics } from '../src/model/economics'

const K = ['fixed', 'et', 'sensor'] as const
const f3 = (o: Record<string, number>, d = 2) => K.map((k) => o[k].toFixed(d)).join(' / ')

for (const s of ['conservative', 'expected', 'optimistic'] as const) {
  const f = farmEconomics(s)
  console.log(
    `\n== ${s}: gross $${Math.round(f.grossUpsideUsd)}  cost/yr $${Math.round(f.annualSystemCostUsd)}  net $${Math.round(f.netUpsideUsd)}  payback ${f.paybackYears.toFixed(1)} y  upfront $${Math.round(f.upfrontCostUsd)}  base revenue $${Math.round(f.baselineRevenueUsd)}  (${((f.grossUpsideUsd / f.baselineRevenueUsd) * 100).toFixed(1)}%)`,
  )
  for (const b of f.blocks) {
    console.log(
      b.block.id, b.block.soil.padEnd(9), 'base', Math.round(b.baselineBoxesPerAcre),
      '| rel', f3(b.rel, 3), '| ECe', f3(b.meanECe), '| ET', f3(b.etRatio), '| in', f3(b.waterIn, 1),
      '| +box/ac', b.extraBoxesPerAcre.toFixed(0), '| $', Math.round(b.upsideUsd),
    )
  }
}
