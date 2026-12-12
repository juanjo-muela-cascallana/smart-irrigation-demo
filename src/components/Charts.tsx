import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, ReferenceLine,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { soils, salinity, layerDepthIn, wettedFraction, type Scenario } from '../data/assumptions'
import { STRATEGIES, type SimResult, type StrategyId } from '../model/simulate'
import type { BlockEcon, FarmEcon } from '../model/economics'
import { variety } from '../model/economics'
import { dayIndexOf } from '../model/weather'
import { fmtDate, int, usd } from '../lib/format'

const COLORS: Record<StrategyId, string> = { fixed: 'var(--series-1)', et: 'var(--series-2)', sensor: 'var(--series-3)' }
const axis = { stroke: 'var(--text-tertiary)', fontSize: 11 }
const tipStyle = {
  contentStyle: { background: 'var(--surface-1)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: 'var(--text-primary)', fontWeight: 600 },
  itemStyle: { color: 'var(--text-primary)' },
}

function monthTicks(season: SimResult['season']) {
  return season.filter((d) => d.date.endsWith('-01')).map((d) => d.date)
}
const monthLabel = (iso: string) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })

export function BlockSeasonCharts({ sims, blockId, dayIdx }: { sims: Record<StrategyId, SimResult>; blockId: string; dayIdx: number }) {
  const season = sims.fixed.season
  const i = sims.fixed.blocks.findIndex((b) => b.block.id === blockId)
  const b = sims.fixed.blocks[i].block
  const s = soils[b.soil]
  const taw = (s.fc - s.wp) * layerDepthIn * wettedFraction * 2
  const fcIn = s.fc * layerDepthIn * wettedFraction
  const data = season.map((d, k) => {
    const row: Record<string, number | string> = { date: d.date }
    for (const st of STRATEGIES) {
      const x = sims[st.id].blocks[i].days[k]
      row[`ec_${st.id}`] = +(0.6 * x.ece1 + 0.4 * x.ece2).toFixed(2)
      row[`dry_${st.id}`] = +(((fcIn - x.w1 + fcIn - x.w2) / taw) * 100).toFixed(0)
    }
    return row
  })
  const today = season[dayIdx].date
  const ticks = monthTicks(season)
  const harvest = variety(b.varietyId).harvest
  return (
    <div className="grid-2e">
      <div>
        <h3>Root-zone salinity (ECe, dS/m)</h3>
        <p className="tiny muted">Dashed line: yield starts to fall above {salinity.thresholdECe.expected} dS/m (expected case).</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="var(--grid)" vertical={false} />
            <XAxis dataKey="date" ticks={ticks} tickFormatter={monthLabel} tick={axis} stroke="var(--grid)" />
            <YAxis tick={axis} stroke="var(--grid)" domain={[0, 'auto']} />
            <Tooltip {...tipStyle} labelFormatter={(l) => fmtDate(String(l))} formatter={(v, n) => [`${v} dS/m`, STRATEGIES.find((x) => `ec_${x.id}` === n)?.short]} />
            <ReferenceLine y={salinity.thresholdECe.expected} stroke="var(--critical)" strokeDasharray="4 4" />
            <ReferenceLine x={today} stroke="var(--text-tertiary)" />
            <ReferenceLine x={harvest} stroke="var(--text-tertiary)" strokeDasharray="2 3" label={{ value: 'harvest', fontSize: 10, fill: 'var(--text-tertiary)', position: 'insideTopRight' }} />
            {STRATEGIES.map((st) => (
              <Line key={st.id} dataKey={`ec_${st.id}`} stroke={COLORS[st.id]} strokeWidth={2} dot={false} isAnimationActive={false} />
            ))}
            <Legend formatter={(v) => STRATEGIES.find((x) => `ec_${x.id}` === v)?.short} wrapperStyle={{ fontSize: 12 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div>
        <h3>Soil water used (% of available)</h3>
        <p className="tiny muted">Dashed line: vines start to feel stress above 45% used (FAO-56).</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="var(--grid)" vertical={false} />
            <XAxis dataKey="date" ticks={ticks} tickFormatter={monthLabel} tick={axis} stroke="var(--grid)" />
            <YAxis tick={axis} stroke="var(--grid)" domain={[0, 100]} />
            <Tooltip {...tipStyle} labelFormatter={(l) => fmtDate(String(l))} formatter={(v, n) => [`${v}%`, STRATEGIES.find((x) => `dry_${x.id}` === n)?.short]} />
            <ReferenceLine y={45} stroke="var(--critical)" strokeDasharray="4 4" />
            <ReferenceLine x={today} stroke="var(--text-tertiary)" />
            {STRATEGIES.map((st) => (
              <Line key={st.id} dataKey={`dry_${st.id}`} stroke={COLORS[st.id]} strokeWidth={1.5} dot={false} isAnimationActive={false} />
            ))}
            <Legend formatter={(v) => STRATEGIES.find((x) => `dry_${x.id}` === v)?.short} wrapperStyle={{ fontSize: 12 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// Upside is "banked" when each variety is harvested.
export function SeasonValueChart({ econ, season, dayIdx }: { econ: FarmEcon; season: SimResult['season']; dayIdx: number }) {
  const data = season.map((d, k) => {
    const banked = econ.blocks
      .filter((b) => dayIndexOf(variety(b.block.varietyId).harvest) <= k)
      .reduce((a, b) => a + b.upsideUsd, 0)
    return { date: d.date, banked: Math.round(banked) }
  })
  const ticks = monthTicks(season)
  const today = season[dayIdx].date
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 4 }}>
        <CartesianGrid stroke="var(--grid)" vertical={false} />
        <XAxis dataKey="date" ticks={ticks} tickFormatter={monthLabel} tick={axis} stroke="var(--grid)" />
        <YAxis tick={axis} stroke="var(--grid)" tickFormatter={(v) => usd(v, true)} width={56} />
        <Tooltip {...tipStyle} labelFormatter={(l) => fmtDate(String(l))} formatter={(v) => [usd(Number(v)), 'Extra margin banked (sensors vs calendar)']} />
        <ReferenceLine x={today} stroke="var(--text-tertiary)" label={{ value: 'today', fontSize: 10, fill: 'var(--text-tertiary)', position: 'insideTopLeft' }} />
        <ReferenceLine y={0} stroke="var(--text-tertiary)" />
        <Area type="stepAfter" dataKey="banked" stroke="var(--series-3)" strokeWidth={2} fill="var(--series-3)" fillOpacity={0.18} isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function HistoryChart({ be }: { be: BlockEcon }) {
  const data = [
    ...be.history.map((h) => ({ label: String(h.year), v: h.boxesPerAcre, kind: 'hist' })),
    { label: '2026 calendar', v: Math.round(be.boxesPerAcre.fixed), kind: 'fixed' },
    { label: '2026 sensors', v: Math.round(be.boxesPerAcre.sensor), kind: 'sensor' },
  ]
  const color = (k: string) => (k === 'hist' ? 'var(--text-tertiary)' : k === 'fixed' ? 'var(--series-1)' : 'var(--series-3)')
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 16, right: 8, bottom: 0, left: -6 }}>
        <CartesianGrid stroke="var(--grid)" vertical={false} />
        <XAxis dataKey="label" tick={axis} stroke="var(--grid)" interval={0} />
        <YAxis tick={axis} stroke="var(--grid)" />
        <Tooltip {...tipStyle} cursor={{ fill: 'var(--surface-2)' }} formatter={(v) => [`${int(Number(v))} boxes/acre`, '']} />
        <ReferenceLine y={be.baselineBoxesPerAcre} stroke="var(--text-secondary)" strokeDasharray="4 4" label={{ value: '5-yr avg', fontSize: 10, fill: 'var(--text-secondary)', position: 'insideTopLeft' }} />
        <Bar dataKey="v" radius={[4, 4, 0, 0]} isAnimationActive={false} label={{ position: 'top', fontSize: 10, fill: 'var(--text-secondary)', formatter: (v: unknown) => int(Number(v)) }}>
          {data.map((d, k) => <Cell key={k} fill={color(d.kind)} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export function ScenarioBars({ all, current }: { all: Record<Scenario, FarmEcon>; current: Scenario }) {
  const data = (['conservative', 'expected', 'optimistic'] as Scenario[]).map((s) => ({
    s: `${s[0].toUpperCase() + s.slice(1)} ${usd(all[s].netUpsideUsd, true)}`,
    key: s,
    net: Math.round(all[s].netUpsideUsd),
  }))
  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, bottom: 0, left: 8 }}>
        <CartesianGrid stroke="var(--grid)" horizontal={false} />
        <XAxis type="number" tick={axis} stroke="var(--grid)" tickFormatter={(v) => usd(v, true)} />
        <YAxis type="category" dataKey="s" tick={axis} stroke="var(--grid)" width={132} />
        <ReferenceLine x={0} stroke="var(--text-secondary)" />
        <Tooltip {...tipStyle} cursor={{ fill: 'var(--surface-2)' }} formatter={(v) => [usd(Number(v)), 'Net upside per year']} />
        <Bar dataKey="net" radius={4} isAnimationActive={false}>
          {data.map((d) => <Cell key={d.key} fill={d.net >= 0 ? 'var(--series-3)' : 'var(--critical)'} fillOpacity={d.key === current ? 1 : 0.45} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
