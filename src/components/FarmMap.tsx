import { useMemo, useState } from 'react'
import { blocks, layout, type Block } from '../data/farm'
import { soils, salinity } from '../data/assumptions'
import { smoothField } from '../model/rng'
import { bulkEC, type SimResult } from '../model/simulate'
import type { DayPlan } from '../model/plan'
import { variety } from '../model/economics'
import { saltColor, waterColor } from '../lib/format'

export type Metric = 'salt' | 'water'

interface Props {
  sim: SimResult
  dayIdx: number
  metric: Metric
  depth: 1 | 2
  plan: DayPlan
  selected: string
  onSelect: (id: string) => void
}

const CELL = 12

function bbox(poly: [number, number][]) {
  const xs = poly.map((p) => p[0])
  const ys = poly.map((p) => p[1])
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }
}

// Value a probe reports: block value × smooth within-block soil variation.
function probeFactor(x: number, y: number, depth: 1 | 2) {
  return 1 + (depth === 1 ? 0.14 : 0.1) * smoothField(x, y)
}

function soilTemp(dayIdx: number, depth: 1 | 2) {
  // °C: warms from ~13 in March to ~27 (30 cm) / ~24 (60 cm) in late July
  const t = Math.sin(((dayIdx - 10) / 245) * Math.PI)
  return depth === 1 ? 13 + 14 * t : 14 + 10 * t
}

export interface ProbeReading {
  id: string
  x: number
  y: number
  ece: number
  ecb: number
  vwc: number
  temp: number
}

export function probeReadings(b: Block, sim: SimResult, dayIdx: number, depth: 1 | 2): ProbeReading[] {
  const br = sim.blocks.find((x) => x.block.id === b.id)!
  const d = br.days[dayIdx]
  const s = soils[b.soil]
  const ece = depth === 1 ? d.ece1 : d.ece2
  const theta = depth === 1 ? d.theta1 : d.theta2
  return b.probes.map((p) => {
    const f = probeFactor(p.x, p.y, depth)
    const fw = 1 + 0.05 * smoothField(p.y, p.x)
    const e = ece * f
    const v = Math.min(s.sat, theta * fw)
    return { id: p.id, x: p.x, y: p.y, ece: e, vwc: v, ecb: bulkEC(e, v, s.sat), temp: soilTemp(dayIdx, depth) + 0.6 * smoothField(p.x + 50, p.y) }
  })
}

export default function FarmMap({ sim, dayIdx, metric, depth, plan, selected, onSelect }: Props) {
  const [tip, setTip] = useState<{ x: number; y: number; html: React.ReactNode } | null>(null)

  const grids = useMemo(
    () =>
      blocks.map((b) => {
        const bb = bbox(b.polygon)
        const cells: { x: number; y: number }[] = []
        for (let x = bb.x0; x < bb.x1; x += CELL) for (let y = bb.y0 - 10; y < bb.y1 + 10; y += CELL) cells.push({ x, y })
        return { b, bb, cells }
      }),
    [],
  )

  const readings = useMemo(
    () => Object.fromEntries(blocks.map((b) => [b.id, probeReadings(b, sim, dayIdx, depth)])),
    [sim, dayIdx, depth],
  )

  const ect = salinity.thresholdECe.expected
  const valueAt = (b: Block, x: number, y: number) => {
    const rs = readings[b.id]
    let num = 0, den = 0
    for (const r of rs) {
      const d2 = (r.x - x) ** 2 + (r.y - y) ** 2 + 400
      const w = 1 / d2
      num += w * (metric === 'salt' ? r.ece : r.vwc / soils[b.soil].fc)
      den += w
    }
    return num / den
  }

  const runById = Object.fromEntries(plan.runs.map((r) => [r.blockId, r]))
  const pumpOn = (id: string) => plan.runs.some((r) => r.open && r.pump === id)

  const showTip = (e: React.MouseEvent, html: React.ReactNode) => {
    const host = (e.currentTarget as SVGElement).closest('.map-wrap')!.getBoundingClientRect()
    setTip({ x: e.clientX - host.left + 12, y: e.clientY - host.top + 12, html })
  }

  return (
    <div className="map-wrap" onMouseLeave={() => setTip(null)}>
      <svg viewBox={`0 0 ${layout.width} ${layout.height}`} role="img" aria-label="Farm map with soil sensor heat map, irrigation pipes and valves">
        <defs>
          {blocks.map((b) => (
            <clipPath id={`clip-${b.id}`} key={b.id}>
              <polygon points={b.polygon.map((p) => p.join(',')).join(' ')} />
            </clipPath>
          ))}
          <style>{`@keyframes flow { to { stroke-dashoffset: -24; } } .flowing { animation: flow 1.2s linear infinite; }`}</style>
        </defs>
        <rect x="0" y="0" width={layout.width} height={layout.height} fill="var(--surface-2)" />
        {/* farm road along the main line */}
        <rect x="80" y={layout.mainY - 14} width={layout.width - 90} height="28" fill="var(--surface-1)" opacity="0.7" />

        {grids.map(({ b, bb, cells }) => {
          const run = runById[b.id]
          const isSel = selected === b.id
          const v = variety(b.varietyId)
          const rowYs: number[] = []
          for (let y = bb.y0 + 10; y < bb.y1 - 4; y += 16) rowYs.push(y)
          return (
            <g key={b.id} onClick={() => onSelect(b.id)} style={{ cursor: 'pointer' }}>
              <g clipPath={`url(#clip-${b.id})`}>
                {cells.map((c, k) => {
                  const val = valueAt(b, c.x + CELL / 2, c.y + CELL / 2)
                  return <rect key={k} x={c.x} y={c.y} width={CELL + 0.5} height={CELL + 0.5} fill={metric === 'salt' ? saltColor(val) : waterColor(val)} />
                })}
                {/* vine rows / drip laterals */}
                {rowYs.map((y) => (
                  <line key={y} x1={bb.x0 + 6} x2={bb.x1 - 6} y1={y} y2={y}
                    stroke={run?.open ? 'var(--pipe)' : 'rgba(60,50,30,0.22)'} strokeWidth={run?.open ? 1.4 : 1}
                    strokeDasharray={run?.open ? '6 6' : undefined} className={run?.open ? 'flowing' : undefined} />
                ))}
              </g>
              <polygon points={b.polygon.map((p) => p.join(',')).join(' ')} fill="none"
                stroke={isSel ? 'var(--text-primary)' : 'rgba(0,0,0,0.25)'} strokeWidth={isSel ? 3 : 1} />
              {/* submain from valve into block */}
              <line x1={b.valve[0]} x2={b.valve[0]} y1={b.valve[1]} y2={b.valve[1] < layout.mainY ? bb.y0 + 8 : bb.y1 - 8}
                stroke="var(--pipe)" strokeWidth={run?.open ? 3 : 1.5} opacity={run?.open ? 1 : 0.5} />
              <g transform={`translate(${bb.x0 + 8}, ${b.valve[1] < layout.mainY ? bb.y0 + 8 : bb.y0 + 6})`}>
                <rect width="118" height="34" rx="6" fill="var(--surface-1)" opacity="0.92" />
                <text x="8" y="14" fontSize="12" fontWeight="700" fill="var(--text-primary)">{b.name}</text>
                <text x="8" y="28" fontSize="10.5" fill="var(--text-secondary)">{v.name}</text>
              </g>
            </g>
          )
        })}

        {/* main line + well + pumps */}
        <line x1={layout.well[0]} x2={980} y1={layout.mainY} y2={layout.mainY} stroke="var(--pipe)" strokeWidth="6" strokeLinecap="round" />
        {plan.runs.some((r) => r.open) && (
          <line x1={layout.well[0]} x2={980} y1={layout.mainY} y2={layout.mainY} stroke="#fff" strokeWidth="2" strokeDasharray="6 10" className="flowing" opacity="0.8" />
        )}
        <circle cx={layout.well[0]} cy={layout.mainY} r="14" fill="var(--surface-1)" stroke="var(--pipe)" strokeWidth="3" />
        <text x={layout.well[0]} y={layout.mainY + 4} fontSize="10" textAnchor="middle" fontWeight="700" fill="var(--text-primary)">Well</text>
        {layout.pumps.map((p) => {
          const on = pumpOn(p.id)
          const info = plan.pumps.find((x) => x.id === p.id)!
          return (
            <g key={p.id}
              onMouseMove={(e) => showTip(e, <><b>Pump {p.id}</b> — {on ? 'ON' : 'OFF'}<br />Runs {info.hours.toFixed(1)} h tonight<br />Peak flow {Math.round(info.peakGpm)} of {info.capacity} gpm</>)}
              onMouseLeave={() => setTip(null)}>
              <line x1={p.x} x2={p.x} y1={p.y} y2={layout.mainY} stroke="var(--pipe)" strokeWidth="3" />
              <circle cx={p.x} cy={p.y} r="15" fill={on ? 'var(--good)' : 'var(--surface-1)'} stroke={on ? 'var(--good)' : 'var(--text-tertiary)'} strokeWidth="2" />
              <text x={p.x} y={p.y + 4} fontSize="11" textAnchor="middle" fontWeight="700" fill={on ? '#fff' : 'var(--text-secondary)'}>{p.id}</text>
            </g>
          )
        })}

        {/* valves */}
        {blocks.map((b) => {
          const run = runById[b.id]
          const open = run?.open
          const [x, y] = b.valve
          return (
            <g key={b.id} transform={`translate(${x}, ${y})`}
              onMouseMove={(e) => showTip(e, <><b>Valve {b.id.replace('B', 'V')}</b> — {open ? 'OPEN' : 'CLOSED'}<br />{open ? `${run.hours.toFixed(1)} h · ${run.inches.toFixed(2)} in · pump ${run.pump}` : 'No irrigation tonight'}<br /><span className="muted">{run?.reason}</span></>)}
              onMouseLeave={() => setTip(null)} onClick={() => onSelect(b.id)} style={{ cursor: 'pointer' }}>
              <rect x="-11" y="-11" width="22" height="22" fill="transparent" />
              <path d="M-9,-7 L9,7 L9,-7 L-9,7 Z" fill={open ? 'var(--good)' : 'var(--surface-1)'} stroke={open ? 'var(--good)' : 'var(--text-tertiary)'} strokeWidth="2" strokeLinejoin="round" />
            </g>
          )
        })}

        {/* probes */}
        {blocks.flatMap((b) =>
          readings[b.id].map((r) => {
            const hot = r.ece > ect
            return (
              <g key={r.id}
                onMouseMove={(e) => showTip(e, <><b>Probe {r.id}</b> · {depth === 1 ? '30 cm (12 in)' : '60 cm (24 in)'}<br />Bulk EC (sensor): <b>{r.ecb.toFixed(2)} dS/m</b><br />Est. salinity ECe: <b>{r.ece.toFixed(2)} dS/m</b> {hot ? '⚠ above limit' : ''}<br />Water content: <b>{(r.vwc * 100).toFixed(0)}%</b> vol<br />Soil temp: <b>{r.temp.toFixed(1)} °C</b></>)}
                onMouseLeave={() => setTip(null)}>
                <circle cx={r.x} cy={r.y} r="11" fill="transparent" />
                <circle cx={r.x} cy={r.y} r="5" fill="var(--text-primary)" stroke="var(--surface-1)" strokeWidth="2" />
              </g>
            )
          }),
        )}
      </svg>
      {tip && <div className="tooltip" style={{ left: Math.min(tip.x, 9999), top: tip.y }}>{tip.html}</div>}
    </div>
  )
}
