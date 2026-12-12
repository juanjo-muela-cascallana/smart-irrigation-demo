import { useEffect, useLayoutEffect, useState } from 'react'

export interface TourStep {
  target: string // element id
  title: string
  body: string
  onEnter?: () => void
}

export default function Tour({ steps, open, onClose }: { steps: TourStep[]; open: boolean; onClose: () => void }) {
  const [i, setI] = useState(0)
  const [rect, setRect] = useState<DOMRect | null>(null)
  const step = steps[i]

  useEffect(() => {
    if (open) setI(0)
  }, [open])

  useEffect(() => {
    if (!open) return
    step.onEnter?.()
    const el = document.getElementById(step.target)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    const t = setTimeout(() => setRect(el?.getBoundingClientRect() ?? null), 450)
    return () => clearTimeout(t)
  }, [open, i, step])

  useLayoutEffect(() => {
    if (!open) return
    const update = () => setRect(document.getElementById(step.target)?.getBoundingClientRect() ?? null)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [open, step])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setI((x) => Math.min(steps.length - 1, x + 1))
      if (e.key === 'ArrowLeft') setI((x) => Math.max(0, x - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose, steps.length])

  if (!open) return null
  const pad = 8
  const vw = window.innerWidth
  const vh = window.innerHeight
  let boxTop = 16
  let boxLeft = 12
  if (rect) {
    const below = rect.bottom + 12
    const above = rect.top - 12 - 200
    boxTop = below + 200 < vh ? below : above > 0 ? above : Math.max(12, vh - 230)
    boxLeft = Math.min(Math.max(12, rect.left), vw - Math.min(380, vw - 24) - 12)
  }
  return (
    <>
      {rect && (
        <div className="tour-ring" style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 }} />
      )}
      <div className="tour-box" role="dialog" aria-label="Guided tour" style={{ top: boxTop, left: boxLeft }}>
        <div className="tiny muted">Step {i + 1} of {steps.length}</div>
        <h3>{step.title}</h3>
        <p>{step.body}</p>
        <div className="row">
          <button className="btn" onClick={onClose}>Close</button>
          <span className="spacer" />
          {i > 0 && <button className="btn" onClick={() => setI(i - 1)}>Back</button>}
          {i < steps.length - 1 ? (
            <button className="btn primary" onClick={() => setI(i + 1)}>Next</button>
          ) : (
            <button className="btn primary" onClick={onClose}>Explore</button>
          )}
        </div>
      </div>
    </>
  )
}
