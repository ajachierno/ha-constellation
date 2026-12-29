import { mirrored, rounded } from './draw';
import type { Shape, XY } from './shape';

/** A curve from `a` to `c`, pulled towards `b`. */
const curve = (a: XY, b: XY, c: XY): XY[] =>
  Array.from({ length: 13 }, (_, i): XY => {
    const [t, u] = [i / 12, 1 - i / 12];
    return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]];
  });

export const jumpRope: Shape = {
  id: 'jump-rope',
  label: 'Jump rope',
  family: 'good news',
  keywords: ['jump rope', 'jump ropes', 'jumping rope', 'skipping rope', 'skipping ropes', 'double dutch'],
  outline: [
    // The handles.
    ...mirrored(rounded(0.1, 0.64, 0.22, 0.96, 0.045), { width: 0.038 }),
    ...mirrored([[0.1, 0.74], [0.22, 0.74]], { width: 0.024 }),
    // The rope, crossed over itself.
    ...mirrored([...curve([0.16, 0.64], [0.16, 0.44], [0.5, 0.38]), ...curve([0.5, 0.38], [0.86, 0.32], [0.86, 0.19]).slice(1), ...curve([0.86, 0.19], [0.86, 0.05], [0.5, 0.05]).slice(1)], { width: 0.036 }),
  ],
  motion: { kind: 'rock', seconds: 2.2, degrees: 9 },
};
