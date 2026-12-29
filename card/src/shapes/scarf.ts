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

export const scarf: Shape = {
  id: 'scarf',
  label: 'Scarf',
  family: 'weather',
  keywords: ['scarf', 'scarves', 'hat and scarf', 'scarf and gloves'],
  except: ['scarf down', 'scarf it down'],
  outline: [
    // Wound round the neck.
    { arc: [0.5, 0.8, 0.2, 0, 360], ry: 0.07, width: 0.034 },
    { line: smooth([[0.3, 0.82], [0.2, 0.78], [0.16, 0.69], [0.22, 0.6], [0.36, 0.55], [0.5, 0.54], [0.64, 0.55], [0.78, 0.6], [0.84, 0.69], [0.8, 0.78], [0.7, 0.82]]), width: 0.045 },
    { line: smooth([[0.22, 0.73], [0.34, 0.65], [0.5, 0.63], [0.66, 0.65], [0.78, 0.73]]), width: 0.022 },
    // The long end in front, with its stripes and fringe.
    { line: [[0.54, 0.54], [0.57, 0.14], [0.79, 0.16], [0.75, 0.59]], width: 0.042, part: 'end' },
    { line: [[0.56, 0.3], [0.78, 0.32]], width: 0.026, part: 'end' },
    { line: [[0.565, 0.23], [0.785, 0.25]], width: 0.026, part: 'end' },
    ...[0.585, 0.64, 0.695, 0.75].map((x): Piece => ({ line: [[x, 0.14], [x + 0.005, 0.05]], width: 0.022, part: 'end' })),
    // The short end.
    { line: [[0.29, 0.57], [0.25, 0.27], [0.46, 0.24], [0.48, 0.54]], width: 0.042 },
    { line: [[0.265, 0.38], [0.47, 0.355]], width: 0.026 },
    ...[0.275, 0.33, 0.385, 0.44].map((x): Piece => ({ line: [[x, 0.25], [x - 0.01, 0.16]], width: 0.022 })),
  ],
  motion: [
    { kind: 'sway', seconds: 4.5, degrees: 24 },
    { kind: 'bob', seconds: 2.6, x: 0.015, part: 'end' },
  ],
};
