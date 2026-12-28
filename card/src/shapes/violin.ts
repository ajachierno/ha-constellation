import type { Piece, Shape, XY } from './shape';

const MIDDLE = 0.38;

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

/** One side: the lower bout, the cut-in waist between its two corners, the upper bout, and the f-hole. */
const side = (sign: 1 | -1): Piece[] => {
  const out = (points: readonly XY[]) => smooth(points.map(([x, y]): XY => [MIDDLE + sign * x, y]));
  return [
    { line: out([[0, 0.04], [0.13, 0.05], [0.22, 0.12], [0.235, 0.2], [0.2, 0.275], [0.21, 0.305]]), width: 0.04 },
    { line: out([[0.21, 0.305], [0.145, 0.34], [0.135, 0.39], [0.185, 0.445]]), width: 0.04 },
    { line: out([[0.185, 0.445], [0.175, 0.475], [0.19, 0.54], [0.14, 0.61], [0.03, 0.63]]), width: 0.04 },
    { line: out([[0.065, 0.42], [0.09, 0.425], [0.085, 0.37], [0.1, 0.3], [0.125, 0.3]]), width: 0.02 },
  ];
};

export const violin: Shape = {
  id: 'violin',
  label: 'Violin',
  family: 'media',
  keywords: ['violin', 'violins', 'violinist', 'fiddle', 'cello', 'orchestra', 'symphony', 'classical music'],
  outline: [
    ...side(1),
    ...side(-1),
    // The fingerboard and tailpiece.
    { line: [[MIDDLE - 0.03, 0.46], [MIDDLE - 0.022, 0.86], [MIDDLE + 0.022, 0.86], [MIDDLE + 0.03, 0.46], [MIDDLE - 0.03, 0.46]], width: 0.026 },
    { line: [[MIDDLE - 0.035, 0.24], [MIDDLE - 0.015, 0.1], [MIDDLE + 0.015, 0.1], [MIDDLE + 0.035, 0.24], [MIDDLE - 0.035, 0.24]], width: 0.022 },
    // The scroll and pegs.
    { arc: [MIDDLE, 0.92, 0.045, 0, 360], width: 0.03 },
    { line: [[MIDDLE - 0.1, 0.84], [MIDDLE + 0.1, 0.84]], width: 0.028 },
    { line: [[MIDDLE - 0.09, 0.79], [MIDDLE + 0.09, 0.79]], width: 0.028 },
    // The bow: the stick, then the hair.
    { line: smooth([[0.74, 0.05], [0.8, 0.5], [0.9, 0.96]]), width: 0.032, part: 'bow' },
    { line: [[0.74, 0.05], [0.81, 0.07], [0.94, 0.93], [0.9, 0.96]], width: 0.018, part: 'bow' },
  ],
  motion: { kind: 'bob', part: 'bow', seconds: 2.2, y: 0.035 },
};
