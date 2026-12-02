/** Mutable state shared between the scroll overlay and the 3D scene (no React re-renders). */
export const stair = {
  /** 0..1 progress through the staircase section */
  p: 0,
  /** pointer offsets, -1..1 */
  mouse: { x: 0, y: 0 },
  /** drag-to-look offsets */
  drag: { x: 0, y: 0, active: false },
};

/** Map scroll progress to a curve parameter with a dwell (plateau) at every hold point. */
export function holdEase(p: number, holds: number) {
  const segs = holds - 1;
  const seg = Math.min(Math.max(p, 0), 1) * segs;
  const i = Math.min(Math.floor(seg), segs - 1);
  const f = seg - i;
  const g = Math.min(Math.max((f - 0.22) / 0.56, 0), 1);
  const e = g * g * (3 - 2 * g);
  return (i + e) / segs;
}

export const BRAND = {
  navy: '#0D2237',
  navy2: '#163350',
  orange: '#FF4F28',
  orange2: '#FF8562',
  light: '#EBEFF5',
  lime: '#D3FF74',
  sky: '#87A5C4',
};
