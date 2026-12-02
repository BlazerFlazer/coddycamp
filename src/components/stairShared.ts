/** Mutable state shared between the DOM overlays and the 3D scene (no React re-renders). */
export const stair = {
  /** 0..1 progress through the journey section */
  p: 0,
  /** raw hold-space position: p * (HOLDS - 1) */
  seg: 0,
  /** 0..1 cinematic arrival animation (time-based, runs after the loader) */
  arrival: 0,
  /** forced door state (explore mode) */
  doorsOpen: 0,
  mouse: { x: 0, y: 0 },
  drag: { x: 0, y: 0, active: false },
};

/** Intro camera stops before the story chapters. */
export const INTRO_HOLDS = 4; // arrival, discovery (logo), entering, lobby

/** Map scroll progress to a curve parameter with a dwell (plateau) at every hold point. */
export function holdEase(p: number, holds: number) {
  const segs = holds - 1;
  const seg = Math.min(Math.max(p, 0), 1) * segs;
  const i = Math.min(Math.floor(seg), segs - 1);
  const f = seg - i;
  const g = Math.min(Math.max((f - 0.2) / 0.6, 0), 1);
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

/** Camera presets for the "explore the academy" mode (world coordinates). */
export const EXPLORE_VIEWS: Record<string, { pos: [number, number, number]; look: [number, number, number] }> = {
  facade: { pos: [-4, 2.4, 42], look: [1.5, 7.5, 14] },
  reception: { pos: [3, 1.75, 11.5], look: [-12, 1.9, 7.2] },
  lounge: { pos: [-1.5, 1.8, 10], look: [10, 1.1, 3.6] },
  classrooms: { pos: [5, 9.6, 24], look: [1, 9.3, 13] },
  exhibition: { pos: [0.4, 5.4, 1.5], look: [1.2, 5.4, -14] },
};
