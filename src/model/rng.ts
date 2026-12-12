// Small seeded random generator so the demo farm is the same on every visit.
export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Smooth 2-D field in roughly [-1, 1], used for within-block soil variation.
export function smoothField(x: number, y: number): number {
  return (
    0.5 * Math.sin(x / 140 + 0.7) * Math.cos(y / 110 - 0.4) +
    0.3 * Math.sin((x + y) / 90 + 1.3) +
    0.2 * Math.cos((x - 2 * y) / 75)
  )
}
