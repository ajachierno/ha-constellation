import type { Piece, Shape, XY } from './shape';

const [TOP, RIGHT, FOOT, LEFT]: readonly [XY, XY, XY, XY] = [[0.8, 0.97], [0.93, 0.56], [0.46, 0.4], [0.4, 0.84]];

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

/** A bow on the tail. */
const bow = (x: number, y: number): Piece => ({
  line: [[x, y], [x - 0.085, y + 0.05], [x - 0.085, y - 0.05], [x, y], [x + 0.085, y + 0.05], [x + 0.085, y - 0.05], [x, y]],
  width: 0.024,
});

export const kite: Shape = {
  id: 'kite',
  label: 'Kite',
  family: 'weather',
  keywords: ['kite', 'kites', 'fly a kite', 'flying a kite', 'kite flying', 'kite weather'],
  outline: [
    { line: [TOP, RIGHT, FOOT, LEFT, TOP], width: 0.046, weight: 1.3 },
    // The spars.
    { line: [TOP, FOOT], width: 0.026 },
    { line: [LEFT, RIGHT], width: 0.026 },
    { line: smooth([FOOT, [0.43, 0.33], [0.35, 0.27], [0.24, 0.27], [0.15, 0.21], [0.15, 0.12], [0.07, 0.04]]), width: 0.028 },
    bow(0.37, 0.28),
    bow(0.155, 0.14),
  ],
  motion: [
    { kind: 'bob', seconds: 3.4, x: 0.02, y: 0.02 },
    { kind: 'rock', seconds: 2.6, degrees: 8 },
  ],
};
