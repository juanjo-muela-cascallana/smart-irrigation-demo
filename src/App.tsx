import { useEffect, useMemo, useState } from 'react'
import FarmMap, { type Metric } from './components/FarmMap'
import ValvePlan from './components/ValvePlan'
import Tour, { type TourStep } from './components/Tour'
import { BlockSeasonCharts, HistoryChart, ScenarioBars, SeasonValueChart } from './components/Charts'
import { allSims, STRATEGIES, type StrategyId } from './model/simulate'
import { dayPlan } from './model/plan'
import { farmEconomics, variety, type FarmEcon } from './model/economics'
import { dayIndexOf } from './model/weather'
import {
  DEMO_TODAY, SCENARIOS, salinity, soils, systemCost, variableCostPerBox, varieties, water, wellECw,
  etoMonthlyIn, kcMonthly, type Ranged, type Scenario,
} from './data/assumptions'
import { blocks } from './data/farm'
import { sources } from './data/sources'
import { fmtDate, int, pct, saltGradient, signed, usd, waterGradient, SALT_MAX } from './lib/format'

const STRAT_COLOR: Record<StrategyId, string> = { fixed: 'var(--series-1)', et: 'var(--series-2)', sensor: 'var(--series-3)' }
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

function SourceLinks({ ids }: { ids: string[] }) {
  return (
    <>
      {ids.map((id, k) => {
        const s = sources[id]
        if (!s) return null
        return (
          <span key={id}>
            {k > 0 && ' · '}
            {s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.label.split(/[,(—]/)[0].trim()}</a> : <i>{s.label.split('—')[0].trim()}</i>}
          </span>
        )
      })}
    </>
  )
}

export default function App() {
  const sims = useMemo(() => allSims(), [])
  const season = sims.fixed.season
  const [scenario, setScenario] = useState<Scenario>('expected')
  const [dayIdx, setDayIdx] = useState(dayIndexOf(DEMO_TODAY))
  const [metric, setMetric] = useState<Metric>('salt')
  const [depth, setDepth] = useState<1 | 2>(1)
  const [mapStrategy, setMapStrategy] = useState<StrategyId>('sensor')
  const [selected, setSelected] = useState('B7')
  const [playing, setPlaying] = useState(false)
  const [tourOpen, setTourOpen] = useState(false)

  const econAll = useMemo(
    () => Object.fromEntries(SCENARIOS.map((s) => [s, farmEconomics(s)])) as Record<Scenario, FarmEcon>,
    [],
  )
  const econ = econAll[scenario]
  const plan = useMemo(() => dayPlan(sims[mapStrategy], dayIdx), [sims, mapStrategy, dayIdx])
  const be = econ.blocks.find((b) => b.block.id === selected)!

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setDayIdx((d) => (d >= season.length - 1 ? (setPlaying(false), d) : d + 1)), 110)
    return () => clearInterval(t)
  }, [playing, season.length])

  useEffect(() => {
    if (!localStorage.getItem('tourSeen')) {
      const t = setTimeout(() => setTourOpen(true), 700)
      localStorage.setItem('tourSeen', '1')
      return () => clearTimeout(t)
    }
  }, [])

  // Farm-level totals per strategy
  const totals = useMemo(() => {
    const out = {} as Record<StrategyId, { boxes: number; revenue: number; inches: number; af: number; salty: number }>
    for (const st of STRATEGIES) {
      let boxes = 0, revenue = 0, acIn = 0, salty = 0
      econ.blocks.forEach((b) => {
        const bx = b.boxesPerAcre[st.id] * b.block.acres
        boxes += bx
        revenue += bx * variety(b.block.varietyId).pricePerBox[scenario]
        acIn += b.waterIn[st.id] * b.block.acres
        if (b.meanECe[st.id] > salinity.thresholdECe[scenario]) salty++
      })
      out[st.id] = { boxes, revenue, inches: acIn / econ.acres, af: acIn / 12, salty }
    }
    return out
  }, [econ, scenario])

  const extraBoxes = totals.sensor.boxes - totals.fixed.boxes
  const extraPct = extraBoxes / totals.fixed.boxes
  const waterDelta = totals.sensor.inches / totals.fixed.inches - 1
  const today = season[dayIdx]

  const steps: TourStep[] = [
    { target: 'hero', title: 'What this demo shows', body: 'A 100-acre table-grape ranch in the San Joaquin Valley with 40 soil probes. The probes measure salinity (EC), moisture and temperature at 30 and 60 cm. The farm is simulated; the science and prices come from published studies.' },
    { target: 'kpis', title: 'The bottom line', body: 'Extra packed boxes and net dollars per year, compared with irrigating by a fixed calendar. Switch Conservative / Expected / Optimistic at the top to see the honest range.' },
    { target: 'map', title: 'The soil map', body: 'Colors show root-zone salinity from the probes (switch to moisture or 60 cm depth). Brown patches are salty. Hover a probe, valve or pump to see its reading. Click a block to select it.', onEnter: () => { setMapStrategy('sensor'); setMetric('salt') } },
    { target: 'timeline', title: 'Replay the season', body: 'Press play or drag the slider. Watch salt build up under the calendar and the ET-only schedule, and watch the sensor schedule flush it in the blocks that need it.' },
    { target: 'plan', title: "Tonight's valve plan", body: 'Which valves to open, for how long, on which pump, and why. Pump capacity limits how many blocks run at once, so the plan staggers them through the night.' },
    { target: 'block', title: 'Inside one block', body: 'Salinity and soil water over the season for the three strategies. The red dashed lines are the limits where yield starts to fall.', onEnter: () => setSelected('B7') },
    { target: 'compare', title: 'Three strategies, side by side', body: 'Fixed calendar, weather (ET) only, and soil sensors. Same farm, same weather, same prices.' },
    { target: 'econ', title: 'Where the money comes from', body: 'Extra boxes × (price − harvest & packing cost), minus the system cost. Most of the value comes from the salty blocks. Non-saline blocks gain little, and the demo says so.' },
    { target: 'science', title: 'Check every number', body: 'Each assumption, its range, and the study behind it. The honest caveats are here too.' },
  ]

  return (
    <div className="app">
      <header className="top">
        <div>
          <h1>Smart Irrigation Demo</h1>
          <div className="sub">Table grapes · San Joaquin Valley, CA · demo farm, 100 acres</div>
        </div>
        <span className="spacer" />
        <div className="seg" role="group" aria-label="Scenario">
          {SCENARIOS.map((s) => (
            <button key={s} aria-pressed={scenario === s} onClick={() => setScenario(s)}>{cap(s)}</button>
          ))}
        </div>
        <button className="btn primary" onClick={() => setTourOpen(true)}>▶ Guided tour</button>
      </header>

      <section id="hero" className="hero">
        <div className="card pitch">
          <h2>Soil sensors that say which valves to open — and what it is worth</h2>
          <p>
            Probes in every block read soil salinity (EC) and moisture day and night. The system waters each block when its own
            root zone dries, and adds extra water to flush salt only where salt is costing yield. The result is measured in packed boxes and dollars.
          </p>
          <p className="tiny" style={{ marginTop: 12 }}>
            <b>Demo data:</b> the farm, its layout and the sensor readings are simulated. The crop science, prices and costs come from published sources (see “Science & sources”).
          </p>
        </div>
        <div id="kpis" className="kpis" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div className="card kpi hero-kpi">
            <div className="label">Net upside per year</div>
            <div className="value num">{usd(econ.netUpsideUsd, true)}</div>
            <div className="note">{usd(econ.grossUpsideUsd, true)} extra margin − {usd(econ.annualSystemCostUsd, true)} system cost</div>
          </div>
          <div className="card kpi">
            <div className="label">Extra packed boxes</div>
            <div className="value num">{signed(extraBoxes)}</div>
            <div className="note">{pct(extraPct)} vs fixed calendar ({int(totals.fixed.boxes)} boxes)</div>
          </div>
          <div className="card kpi">
            <div className="label">Payback</div>
            <div className="value num">{Number.isFinite(econ.paybackYears) ? `${econ.paybackYears.toFixed(1)} yr` : 'none'}</div>
            <div className="note">on {usd(econ.upfrontCostUsd, true)} upfront hardware + install</div>
          </div>
          <div className="card kpi">
            <div className="label">Water applied vs calendar</div>
            <div className="value num">{pct(waterDelta, 0)}</div>
            <div className="note">{totals.sensor.inches.toFixed(1)} vs {totals.fixed.inches.toFixed(1)} in/acre; extra goes to salty blocks</div>
          </div>
        </div>
      </section>

      <div className="section-title"><span className="step">1</span><h2>Today on the farm</h2><span className="muted small">{fmtDate(today.date)} 2026{today.heat ? ' · 🔥 heat wave' : ''}</span></div>
      <section className="grid-2">
        <div className="card" id="map">
          <div className="map-controls">
            <div className="seg" role="group" aria-label="Map layer">
              <button aria-pressed={metric === 'salt'} onClick={() => setMetric('salt')}>Salinity</button>
              <button aria-pressed={metric === 'water'} onClick={() => setMetric('water')}>Moisture</button>
            </div>
            <div className="seg" role="group" aria-label="Depth">
              <button aria-pressed={depth === 1} onClick={() => setDepth(1)}>30 cm</button>
              <button aria-pressed={depth === 2} onClick={() => setDepth(2)}>60 cm</button>
            </div>
            <div className="seg" role="group" aria-label="Strategy on map">
              {STRATEGIES.map((s) => (
                <button key={s.id} aria-pressed={mapStrategy === s.id} onClick={() => setMapStrategy(s.id)}>{s.short}</button>
              ))}
            </div>
          </div>
          <FarmMap sim={sims[mapStrategy]} dayIdx={dayIdx} metric={metric} depth={depth} plan={plan} selected={selected} onSelect={setSelected} />
          <div className="legend" style={{ marginTop: 8 }}>
            {metric === 'salt' ? (
              <>
                <span>Salinity ECe</span><span className="num">0</span>
                <span className="ramp" style={{ background: saltGradient }} />
                <span className="num">{SALT_MAX}+ dS/m</span>
                <span>· limit {salinity.thresholdECe.expected} dS/m</span>
              </>
            ) : (
              <>
                <span>Soil water</span><span>dry</span>
                <span className="ramp" style={{ background: waterGradient }} />
                <span>field capacity</span>
              </>
            )}
            <span>· ● probe · ⧓ valve (green = open) · P = pump</span>
          </div>
          <div className="timeline" id="timeline">
            <button className="btn" onClick={() => { if (dayIdx >= season.length - 1) setDayIdx(0); setPlaying(!playing) }} aria-label={playing ? 'Pause' : 'Play season'}>
              {playing ? '❚❚' : '▶'}
            </button>
            <input type="range" min={0} max={season.length - 1} value={dayIdx} onChange={(e) => { setPlaying(false); setDayIdx(+e.target.value) }} aria-label="Day of season" />
            <span className="date num">{fmtDate(today.date)}</span>
            <button className="btn hide-sm" onClick={() => { setPlaying(false); setDayIdx(dayIndexOf(DEMO_TODAY)) }}>Today</button>
          </div>
        </div>
        <div className="card" id="plan">
          <div className="card-head">
            <h2>Tonight's valve plan</h2>
            <p>
              <span className="dot" style={{ background: STRAT_COLOR[mapStrategy] }} /> {STRATEGIES.find((s) => s.id === mapStrategy)!.name}
            </p>
          </div>
          <ValvePlan plan={plan} selected={selected} onSelect={setSelected} />
        </div>
      </section>

      <div className="section-title"><span className="step">2</span><h2>Inside one block</h2></div>
      <section className="card" id="block">
        <div className="card-head">
          <select value={selected} onChange={(e) => setSelected(e.target.value)} className="btn" aria-label="Block">
            {blocks.map((b) => <option key={b.id} value={b.id}>{b.name} — {variety(b.varietyId).name}</option>)}
          </select>
          <p>
            {soils[be.block.soil].name} · {be.block.acres} acres · harvest {fmtDate(variety(be.block.varietyId).harvest)} ·
            season salinity {be.meanECe.fixed.toFixed(1)} → {be.meanECe.sensor.toFixed(1)} dS/m with sensors ·{' '}
            <b>{signed(be.extraBoxesPerAcre)} boxes/acre</b> ({usd(be.upsideUsd)} for the block)
          </p>
        </div>
        <BlockSeasonCharts sims={sims} blockId={selected} dayIdx={dayIdx} />
      </section>

      <div className="section-title"><span className="step">3</span><h2>Three strategies compared</h2><span className="muted small">same farm, weather and prices · {cap(scenario)} case</span></div>
      <section id="compare">
        <div className="strategy-cards">
          {STRATEGIES.map((s) => {
            const t = totals[s.id]
            return (
              <div key={s.id} className={`strategy-card ${s.id === 'sensor' ? 'win' : ''}`}>
                <h3><span className="swatch" style={{ background: STRAT_COLOR[s.id] }} />{s.name}</h3>
                <p className="small muted" style={{ marginTop: 4 }}>{s.desc}</p>
                <div className="big num">{int(t.boxes)} boxes</div>
                <dl>
                  <dt>vs fixed calendar</dt><dd>{s.id === 'fixed' ? '—' : `${signed(t.boxes - totals.fixed.boxes)} (${pct(t.boxes / totals.fixed.boxes - 1)})`}</dd>
                  <dt>Crop value (FOB)</dt><dd>{usd(t.revenue, true)}</dd>
                  <dt>Water applied</dt><dd>{t.inches.toFixed(1)} in · {int(t.af)} AF</dd>
                  <dt>Blocks above salt limit</dt><dd>{t.salty} of 8</dd>
                </dl>
              </div>
            )
          })}
        </div>
        <div className="card" style={{ marginTop: 12 }}>
          <div className="card-head">
            <h3>Extra margin banked through the season (sensors vs calendar)</h3>
            <p>The gain is real only when each variety is harvested: Flame in June, Scarlet Royal in August, Sweet Globe in late August, Autumn King in September.</p>
          </div>
          <SeasonValueChart econ={econ} season={season} dayIdx={dayIdx} />
        </div>
      </section>

      <div className="section-title"><span className="step">4</span><h2>Economics</h2><span className="muted small">{cap(scenario)} case</span></div>
      <section id="econ" className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>Upside by block</h3>
            <p>Baseline = this block's 5-year average (2021–2025). Extra boxes are valued at price − {usd(variableCostPerBox[scenario])} harvest, packing & commission per box.</p>
          </div>
          <div className="scroll-x">
            <table className="t">
              <thead>
                <tr>
                  <th>Block</th><th className="hide-sm">Variety</th><th className="r">5-yr avg</th><th className="r">2026 sensors</th>
                  <th className="r">Extra / acre</th><th className="r">Margin / box</th><th className="r">Block upside</th>
                </tr>
              </thead>
              <tbody>
                {econ.blocks.map((b) => (
                  <tr key={b.block.id} className={`click ${selected === b.block.id ? 'sel' : ''}`} onClick={() => setSelected(b.block.id)}>
                    <td><b>{b.block.name}</b> <span className="tiny muted">{soils[b.block.soil].name}</span></td>
                    <td className="hide-sm">{variety(b.block.varietyId).name}</td>
                    <td className="r num">{int(b.baselineBoxesPerAcre)}</td>
                    <td className="r num">{int(b.boxesPerAcre.sensor)}</td>
                    <td className="r num">{signed(b.extraBoxesPerAcre)}</td>
                    <td className="r num">{usd(b.marginPerBox)}</td>
                    <td className="r num"><b>{usd(b.upsideUsd)}</b></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>Farm</td><td className="hide-sm" /><td className="r num" /><td className="r num" />
                  <td className="r num">{signed(extraBoxes / econ.acres)}</td><td />
                  <td className="r num">{usd(econ.grossUpsideUsd)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div style={{ marginTop: 16 }}>
            <h3>{be.block.name}: yield history and 2026 projection (boxes/acre)</h3>
            <HistoryChart be={be} />
          </div>
        </div>
        <div className="card">
          <h3>System cost and return</h3>
          <table className="t" style={{ marginTop: 8 }}>
            <tbody>
              <tr><td>{systemCost.sensorStations} probe stations × {usd(systemCost.hardwarePerStation[scenario])}</td><td className="r num">{usd(systemCost.sensorStations * systemCost.hardwarePerStation[scenario])}</td></tr>
              <tr><td>{systemCost.valveControllers} valve controllers × {usd(systemCost.hardwarePerValve[scenario])}</td><td className="r num">{usd(systemCost.valveControllers * systemCost.hardwarePerValve[scenario])}</td></tr>
              <tr><td>Gateway</td><td className="r num">{usd(systemCost.gateway[scenario])}</td></tr>
              <tr><td>Install, {econ.acres} acres × {usd(systemCost.installPerAcre[scenario])}</td><td className="r num">{usd(econ.acres * systemCost.installPerAcre[scenario])}</td></tr>
              <tr><td><b>Upfront</b></td><td className="r num"><b>{usd(econ.upfrontCostUsd)}</b></td></tr>
              <tr><td>Hardware over {systemCost.hardwareLifeYears} years, per year</td><td className="r num">{usd(econ.upfrontCostUsd / systemCost.hardwareLifeYears)}</td></tr>
              <tr><td>Software, {usd(systemCost.subscriptionPerAcreYr[scenario])}/acre/yr</td><td className="r num">{usd(econ.acres * systemCost.subscriptionPerAcreYr[scenario])}</td></tr>
              <tr><td><b>Annual cost</b> ({usd(econ.annualSystemCostUsd / econ.acres)}/acre)</td><td className="r num"><b>{usd(econ.annualSystemCostUsd)}</b></td></tr>
              <tr><td>Extra margin from yield</td><td className="r num">{usd(econ.grossUpsideUsd)}</td></tr>
              <tr><td><b>Net upside per year</b></td><td className="r num"><b>{usd(econ.netUpsideUsd)}</b></td></tr>
              <tr><td>Return on annual cost</td><td className="r num">{(econ.roi * 100).toFixed(0)}%</td></tr>
            </tbody>
          </table>
          <h3 style={{ marginTop: 16 }}>Net upside per year, by scenario</h3>
          <ScenarioBars all={econAll} current={scenario} />
          <div className="callout" style={{ marginTop: 8 }}>
            Break-even is about <b>{int(econ.annualSystemCostUsd / econ.acres / (econ.blocks.reduce((a, b) => a + b.marginPerBox, 0) / econ.blocks.length))} extra packed boxes per acre</b>
            {' '}({((econ.annualSystemCostUsd / econ.acres / (econ.blocks.reduce((a, b) => a + b.marginPerBox * b.baselineBoxesPerAcre, 0) / econ.blocks.length)) * 100).toFixed(1)}% of the crop).
            Production systems with 1 station per 10–20 acres cost about $50/acre/yr.
          </div>
        </div>
      </section>

      <div className="section-title"><span className="step">5</span><h2>Science & sources</h2></div>
      <section id="science" className="grid-2">
        <div className="card">
          <h3>What the research says</h3>
          <ul className="small" style={{ paddingLeft: 18, marginTop: 8 }}>
            <li><b>Salt costs grape yield above a threshold.</b> Grape is moderately sensitive: yield falls 6–15% for each dS/m of root-zone ECe above 1.5–3.3 dS/m, depending on rootstock. <SourceLinks ids={['maas1977', 'zhang2002']} /></li>
            <li><b>Timing matters.</b> Salt during berry growth hurts about 3× more than during ripening. <SourceLinks ids={['stevens1999']} /></li>
            <li><b>Leaching controls root-zone salt.</b> At a 10% leaching fraction root-zone ECe ≈ 2.1 × water EC; at 20% it is ≈ 1.3 ×. Drip leaves salt at the edge of the wetted zone. <SourceLinks ids={['ayers1985', 'hanson2006']} /></li>
            <li><b>Mild water deficit costs little.</b> Thompson Seedless yield does not rise above 0.6–0.8 of full crop water use. <SourceLinks ids={['williams2010']} /></li>
            <li><b>Sensors save water more reliably than they raise yield.</b> Reviews show 1–38% water savings with similar or larger yields; grape trials show similar yields with much less water. <SourceLinks ids={['datta2023', 'irrsci2024']} /></li>
            <li><b>EC maps relate to yield only moderately</b> (r ≈ 0.5 for cotton in the San Joaquin Valley). <SourceLinks ids={['corwin2003']} /></li>
          </ul>
          <div className="callout warn" style={{ marginTop: 12 }}>
            <b>Honest caveats.</b> No published trial has yet measured table-grape yield after sensor-triggered leaching. There is no salinity curve for
            Flame, Scarlet Royal, Autumn King or Sweet Globe; the model uses Thompson Seedless / FAO values. Converting probe bulk EC to ECe is ±20% at best and
            needs a soil-paste calibration per site. The upside is concentrated in salty blocks — a real sale should start with a soil and well-water test.
          </div>
          <h3 style={{ marginTop: 16 }}>How the model works</h3>
          <ol className="small" style={{ paddingLeft: 18, marginTop: 8 }}>
            <li>Daily weather from Fresno-area CIMIS normals (ETo {etoMonthlyIn.reduce((a, b) => a + b, 0).toFixed(0)} in/yr) with three summer heat waves; crop water use = ETo × Kc (peak {Math.max(...kcMonthly)}).</li>
            <li>Each block has two soil layers (the 30 cm and 60 cm probes) inside the drip-wetted zone. Water and salt are balanced every day; well water EC {wellECw} dS/m.</li>
            <li>The three strategies decide each day's water; two {`${750}`} gpm pumps limit how many blocks run at once.</li>
            <li>Yield = water factor (FAO-33, Ky {water.ky.expected}, with a no-loss plateau) × salt factor (threshold–slope, berry-growth weighted).</li>
            <li>History: each block's 2021–2025 yields come from UC Davis variety yields, scaled by its soil and by year (2023 was a storm year). The calendar case reproduces the 5-year average; the other strategies are compared to it.</li>
          </ol>
        </div>
        <div className="card">
          <h3>Assumptions ({cap(scenario)} column in bold)</h3>
          <div className="scroll-x">
            <table className="t assump" style={{ marginTop: 8 }}>
              <thead><tr><th>Parameter</th><th className="r">Cons.</th><th className="r">Exp.</th><th className="r">Opt.</th><th>Source</th></tr></thead>
              <tbody>
                {([
                  ['Salt threshold (ECe, dS/m)', salinity.thresholdECe],
                  ['Yield loss per dS/m (%)', salinity.slope],
                  ['No-loss water plateau (ETa/ETc)', water.plateau],
                  ['Harvest+pack cost ($/box)', variableCostPerBox],
                  ...varieties.map((v) => [`${v.name} price ($/box)`, v.pricePerBox] as [string, Ranged]),
                  ['Probe station ($)', systemCost.hardwarePerStation],
                  ['Software ($/acre/yr)', systemCost.subscriptionPerAcreYr],
                ] as [string, Ranged][]).map(([name, r]) => (
                  <tr key={name}>
                    <td>{name}</td>
                    {SCENARIOS.map((s) => <td key={s} className="r num" style={{ fontWeight: s === scenario ? 700 : 400 }}>{r[s]}</td>)}
                    <td className="tiny"><SourceLinks ids={r.source} /></td>
                  </tr>
                ))}
                {varieties.map((v) => (
                  <tr key={v.id + 'y'}><td>{v.name} mature yield (boxes/acre)</td><td className="r num" colSpan={3}>{int(v.avgBoxesPerAcre.expected)}</td><td className="tiny"><SourceLinks ids={v.avgBoxesPerAcre.source} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 style={{ marginTop: 16 }}>All sources</h3>
          <ul className="sources" style={{ paddingLeft: 18, marginTop: 8 }}>
            {Object.entries(sources).filter(([id]) => id !== 'assumption').map(([id, s]) => (
              <li key={id}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.label}</a> : s.label}</li>
            ))}
          </ul>
          <p className="tiny muted">Full research report: <a href="https://github.com/juanjo-muela-cascallana/smart-irrigation-demo/blob/main/docs/RESEARCH.md" target="_blank" rel="noreferrer">docs/RESEARCH.md</a></p>
        </div>
      </section>

      <footer>
        Smart Irrigation Demo · a product concept. Farm, layout and sensor readings are simulated; agronomic relationships, prices and costs are from the cited sources.
      </footer>

      <Tour steps={steps} open={tourOpen} onClose={() => setTourOpen(false)} />
    </div>
  )
}
