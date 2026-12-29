import type { Shape, XY } from './shape';

/** A point `u` along the sword from its pommel and `v` to the left of it. */
const at = (u: number, v: number): XY => [0.05 + (u - v) * Math.SQRT1_2, 0.05 + (u + v) * Math.SQRT1_2];
const [px, py] = at(0.07, 0);

export const sword: Shape = {
  id: 'sword',
  label: 'Sword',
  family: 'travel',
  keywords: ['sword', 'swords', 'sword fight', 'sword fighting', 'swordsman', 'excalibur', 'dagger', 'daggers', 'cutlass'],
  except: ['double-edged sword', 'sword of damocles'],
  outline: [
    { line: [at(0.38, 0.06), at(1.1, 0.055), at(1.26, 0), at(1.1, -0.055), at(0.38, -0.06)], width: 0.036, weight: 1.2 },
    { line: [at(0.42, 0), at(1.02, 0)], width: 0.02 },
    // The guard, grip and pommel.
    { line: [at(0.42, 0.22), at(0.37, 0.19), at(0.37, -0.19), at(0.42, -0.22)], width: 0.055, weight: 1.5 },
    { line: [at(0.35, 0.035), at(0.13, 0.035)], width: 0.026 },
    { line: [at(0.35, -0.035), at(0.13, -0.035)], width: 0.026 },
    ...[0.18, 0.24, 0.3].map((u) => ({ line: [at(u - 0.02, 0.035), at(u + 0.02, -0.035)], width: 0.02 })),
    { arc: [px, py, 0.052, 0, 360], width: 0.036 },
  ],
  motion: [
    { kind: 'rock', seconds: 2.4, degrees: 12 },
    { kind: 'flash', seconds: 2.4, low: 0.65 },
  ],
};
