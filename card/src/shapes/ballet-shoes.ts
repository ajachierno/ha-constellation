import { mirrored } from './draw';
import type { Shape, XY } from './shape';

/** A curve through all the points. */
const smooth = (points: readonly XY[]): XY[] =>
  points.flatMap((b, i): XY[] => {
    const c = points[i + 1];
    if (!c) return [b];
    const a = points[i - 1] ?? b;
    const d = points[i + 2] ?? c;
    return [0, 0.25, 0.5, 0.75].map((t): XY => {
      const on = (k: 0 | 1) =>
        b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * (b[k] - c[k]) + d[k] - a[k])));
      return [on(0), on(1)];
    });
  });

export const balletShoes: Shape = {
  id: 'ballet-shoes',
  label: 'Ballet shoes',
  family: 'good news',
  keywords: ['ballet', 'ballets', 'ballet shoes', 'ballet class', 'ballerina', 'ballerinas', 'pointe shoes', 'the nutcracker', 'dance recital', 'dance class', 'dance lessons'],
  // A pair of feet up on their toes, heel to heel.
  outline: [
    // The shin, the instep and the toes, then the heel and the calf.
    ...mirrored(smooth([[0.76, 0.97], [0.75, 0.68], [0.81, 0.52], [0.85, 0.38], [0.81, 0.2], [0.76, 0.04]]), { width: 0.04, weight: 1.1 }),
    ...mirrored([[0.76, 0.04], [0.65, 0.04]], { width: 0.045, weight: 1.3 }),
    ...mirrored(smooth([[0.65, 0.04], [0.66, 0.2], [0.65, 0.34], [0.57, 0.44], [0.55, 0.52], [0.6, 0.61], [0.61, 0.74], [0.59, 0.97]]), { width: 0.04, weight: 1.1 }),
    // The edge of the shoe.
    ...mirrored(smooth([[0.56, 0.55], [0.64, 0.45], [0.73, 0.34], [0.84, 0.32]]), { width: 0.03 }),
    // The ribbons cross up the ankle.
    ...mirrored([[0.57, 0.56], [0.75, 0.69], [0.61, 0.82]], { width: 0.028, weight: 1.2 }),
    ...mirrored([[0.79, 0.56], [0.61, 0.69], [0.75, 0.82]], { width: 0.028, weight: 1.2 }),
  ],
  motion: { kind: 'bob', seconds: 1.6, y: 0.025 },
};
