import { mirrored } from './draw';
import type { Shape, XY } from './shape';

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

export const hoodie: Shape = {
  id: 'hoodie',
  label: 'Hoodie',
  family: 'home',
  keywords: ['hoodie', 'hoodies', 'sweatshirt', 'sweatshirts', 'hooded jacket'],
  outline: [
    // The hood, and its opening.
    ...mirrored(smooth([[0.5, 0.97], [0.38, 0.94], [0.31, 0.83], [0.31, 0.7], [0.36, 0.62], [0.5, 0.56]]), { width: 0.042 }),
    { arc: [0.5, 0.76, 0.11, 0, 360], ry: 0.13, width: 0.03 },
    // The sleeves and the body.
    ...mirrored([[0.31, 0.72], [0.18, 0.65], [0.11, 0.54], [0.04, 0.18], [0.18, 0.14], [0.26, 0.42]], { width: 0.042 }),
    ...mirrored([[0.26, 0.47], [0.26, 0.05], [0.5, 0.05]], { width: 0.042 }),
    ...mirrored([[0.055, 0.25], [0.2, 0.21]], { width: 0.022 }),
    // The front pocket.
    { line: [[0.35, 0.12], [0.35, 0.21], [0.41, 0.32], [0.59, 0.32], [0.65, 0.21], [0.65, 0.12], [0.35, 0.12]], width: 0.028 },
    // The strings.
    ...mirrored([[0.45, 0.6], [0.44, 0.42]], { width: 0.024, weight: 1.5, part: 'strings' }),
  ],
  motion: [
    { kind: 'sway', seconds: 5.5, degrees: 28 },
    { kind: 'bob', seconds: 2.2, x: 0.012, part: 'strings' },
  ],
};
