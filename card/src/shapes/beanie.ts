import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A curve through all the points. */
const smooth = (points: readonly XY[]): XY[] =>
  points.flatMap((b, i): XY[] => {
    const c = points[i + 1];
    if (!c) return [b];
    const a = points[i - 1] ?? b;
    const d = points[i + 2] ?? c;
    return [0, 0.2, 0.4, 0.6, 0.8].map((t): XY => {
      const on = (k: 0 | 1) => b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * (b[k] - c[k]) + d[k] - a[k])));
      return [on(0), on(1)];
    });
  });

export const beanie: Shape = {
  id: 'beanie',
  label: 'Beanie',
  family: 'weather',
  keywords: ['beanie', 'beanies', 'winter hat', 'wool hat', 'woolly hat', 'knit hat', 'knit cap', 'bobble hat'],
  except: ['beanie baby', 'beanie babies'],
  outline: [
    { arc: [0.5, 0.86, 0.095, 0, 360], width: 0.042, part: 'bobble' },
    { line: smooth([[0.13, 0.33], [0.14, 0.5], [0.22, 0.65], [0.35, 0.74], [0.5, 0.765], [0.65, 0.74], [0.78, 0.65], [0.86, 0.5], [0.87, 0.33]]), width: 0.045 },
    // The turned-up brim and its ribs.
    { line: rounded(0.07, 0.1, 0.93, 0.33, 0.06), width: 0.045 },
    ...[0.2, 0.32, 0.44, 0.56, 0.68, 0.8].map((x): Piece => ({ line: [[x, 0.14], [x, 0.29]], width: 0.026 })),
    // The knitted pattern.
    { line: [[0.17, 0.44], [0.28, 0.55], [0.39, 0.44], [0.5, 0.55], [0.61, 0.44], [0.72, 0.55], [0.83, 0.44]], width: 0.03 },
  ],
  motion: [
    { kind: 'rock', seconds: 2.8, degrees: 8 },
    { kind: 'bob', seconds: 1.4, x: 0.012, part: 'bobble' },
  ],
};
