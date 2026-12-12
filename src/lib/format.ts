export const usd = (n: number, compact = false) =>
  compact && Math.abs(n) >= 1e6
    ? `${n < 0 ? '−' : ''}$${(Math.abs(n) / 1e6).toFixed(2)}M`
    : compact && Math.abs(n) >= 1000
    ? `${n < 0 ? '−' : ''}$${(Math.abs(n) / 1000).toFixed(Math.abs(n) >= 100000 ? 0 : 1)}k`
    : `${n < 0 ? '−' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`

export const int = (n: number) => Math.round(n).toLocaleString('en-US')
export const pct = (n: number, d = 1) => `${n >= 0 ? '+' : '−'}${Math.abs(n * 100).toFixed(d)}%`
export const signed = (n: number) => `${n >= 0 ? '+' : '−'}${int(Math.abs(n))}`

export function fmtDate(iso: string) {
  const d = new Date(iso + 'T00:00:00Z')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
}

// Sequential ramps (one hue, light → dark).
const SALT = ['#fbf3e4', '#f6dfb5', '#efc27f', '#e39a4b', '#c96f2a', '#9c4a1c', '#6b2f12']
const WATER = ['#eef5fd', '#cce3fd', '#9dc8f7', '#6aabf1', '#338ced', '#1b64be', '#0e3d7e']

function lerpHex(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16))
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16))
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('')
}

function ramp(stops: string[], t: number) {
  const x = Math.max(0, Math.min(1, t)) * (stops.length - 1)
  const i = Math.min(stops.length - 2, Math.floor(x))
  return lerpHex(stops[i], stops[i + 1], x - i)
}

export const SALT_MAX = 5 // dS/m at the dark end
export const saltColor = (ece: number) => ramp(SALT, ece / SALT_MAX)
export const waterColor = (fracOfFc: number) => ramp(WATER, (fracOfFc - 0.3) / 0.75)
export const saltGradient = `linear-gradient(90deg, ${SALT.join(',')})`
export const waterGradient = `linear-gradient(90deg, ${WATER.join(',')})`
