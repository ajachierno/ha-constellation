import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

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

/** A drone pipe up out of the bag: the pipe, two collars and a wide end. */
const drone = (foot: XY, turn: number, length: number): Piece[] => {
  const at = (up: number, side: number) => around(around(foot, up, turn), side, turn - 90);
  return [
    { line: [at(0, 0), at(length, 0)], width: 0.036 },
    { line: [at(length * 0.45, -0.04), at(length * 0.45, 0.04)], width: 0.036 },
    { line: [at(length, -0.045), at(length, 0.045)], width: 0.045, weight: 1.3 },
  ];
};

export const bagpipes: Shape = {
  id: 'bagpipes',
  label: 'Bagpipes',
  family: 'media',
  keywords: ['bagpipes', 'bagpipe', 'bagpiper', 'bagpipers', 'pipe band', 'scottish music', 'highland games'],
  outline: [
    { line: smooth([[0.2, 0.34], [0.26, 0.47], [0.42, 0.54], [0.64, 0.53], [0.83, 0.43], [0.92, 0.28], [0.84, 0.17], [0.66, 0.15], [0.44, 0.19], [0.27, 0.25], [0.2, 0.34]]), width: 0.045, weight: 1.2, part: 'bag' },
    // The tartan on the bag.
    { line: [[0.44, 0.21], [0.56, 0.51]], width: 0.022, part: 'bag' },
    { line: [[0.62, 0.18], [0.74, 0.46]], width: 0.022, part: 'bag' },
    { line: [[0.3, 0.38], [0.87, 0.3]], width: 0.022, part: 'bag' },
    ...drone([0.45, 0.56], 100, 0.4),
    ...drone([0.58, 0.56], 82, 0.32),
    ...drone([0.7, 0.53], 64, 0.31),
    // The blowpipe, then the chanter with its holes.
    { line: [[0.3, 0.52], [0.13, 0.78]], width: 0.036 },
    { line: [[0.1, 0.76], [0.16, 0.8]], width: 0.036, weight: 1.3 },
    { line: [[0.21, 0.32], [0.1, 0.06]], width: 0.045, weight: 1.2 },
    { line: [[0.04, 0.075], [0.15, 0.035]], width: 0.04, weight: 1.2 },
  ],
  motion: { kind: 'pulse', part: 'bag', centre: [0.56, 0.35], seconds: 2.2, amount: 0.05 },
};
