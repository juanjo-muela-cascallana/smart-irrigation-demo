import type { DayPlan } from '../model/plan'
import { fmtClock } from '../model/plan'

interface Props {
  plan: DayPlan
  selected: string
  onSelect: (id: string) => void
}

const SPAN = 24 // hours shown in the bar (20:00 → 20:00)

export default function ValvePlan({ plan, selected, onSelect }: Props) {
  const open = plan.runs.filter((r) => r.open)
  return (
    <div>
      <div className="small muted" style={{ marginBottom: 8 }}>
        {open.length} of 8 valves open · {plan.totalAcreInches.toFixed(0)} acre-inches ·{' '}
        {plan.pumps.map((p) => `${p.id} ${p.hours > 0 ? `on ${p.hours.toFixed(1)} h` : 'off'}`).join(' · ')}
      </div>
      <div className="scroll-x">
        <table className="t">
          <thead>
            <tr>
              <th>Valve</th>
              <th>Status</th>
              <th className="r">Hours</th>
              <th className="hide-sm">Window (from 20:00)</th>
            </tr>
          </thead>
          <tbody>
            {plan.runs.map((r) => (
              <tr key={r.blockId} className={`click ${selected === r.blockId ? 'sel' : ''}`} onClick={() => onSelect(r.blockId)}>
                <td>
                  <b>{r.blockId.replace('B', 'V')}</b> <span className="muted small">{r.blockName}</span>
                  <div className="tiny muted" style={{ marginTop: 2, maxWidth: 340 }}>{r.reason}</div>
                </td>
                <td>{r.open ? <span className="pill open">● Open · {r.pump}</span> : <span className="pill closed">○ Closed</span>}</td>
                <td className="r num">{r.open ? r.hours.toFixed(1) : '—'}</td>
                <td className="hide-sm">
                  {r.open ? (
                    <>
                      <div className="gantt" title={`${fmtClock(r.start)}–${fmtClock(r.end)}`}>
                        <span style={{ left: `${(r.start / SPAN) * 100}%`, width: `${Math.max(2, ((r.end - r.start) / SPAN) * 100)}%` }} />
                      </div>
                      <div className="tiny muted num">{fmtClock(r.start)}–{fmtClock(r.end)}</div>
                    </>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
