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

/** One side: the lower bout, the waist, the sloping shoulder, and the f-hole. */
const side = (sign: 1 | -1): Piece[] => {
  const out = (points: readonly XY[]) => smooth(points.map(([x, y]): XY => [0.5 + sign * x, y]));
  return [
    { line: out([[0, 0.14], [0.14, 0.15], [0.23, 0.22], [0.235, 0.3], [0.2, 0.365], [0.215, 0.39]]), width: 0.04 },
    { line: out([[0.215, 0.39], [0.15, 0.42], [0.145, 0.47], [0.19, 0.515]]), width: 0.04 },
    { line: out([[0.19, 0.515], [0.185, 0.57], [0.18, 0.64], [0.11, 0.7], [0.035, 0.73]]), width: 0.04 },
    { line: out([[0.075, 0.38], [0.1, 0.38], [0.095, 0.33], [0.11, 0.27], [0.135, 0.275]]), width: 0.02 },
  ];
};

export const cello: Shape = {
  id: 'cello',
  label: 'Cello',
  family: 'media',
  keywords: ['cello', 'cellos', 'cellist', 'cellists', 'cello lesson', 'cello lessons', 'cello music', 'cello suite', 'double bass', 'string quartet', 'chamber music'],
  outline: [
    ...side(1),
    ...side(-1),
    // The spike it stands on, and the floor.
    { line: [[0.5, 0.14], [0.5, 0.03]], width: 0.034, weight: 1.3 },
    { line: [[0.3, 0.025], [0.7, 0.025]], width: 0.034 },
    // The neck, the scroll and the pegs.
    { line: [[0.47, 0.56], [0.478, 0.9]], width: 0.026 },
    { line: [[0.53, 0.56], [0.522, 0.9]], width: 0.026 },
    { arc: [0.5, 0.935, 0.038, 0, 360], width: 0.03 },
    { line: [[0.41, 0.87], [0.59, 0.87]], width: 0.028 },
    { line: [[0.42, 0.82], [0.58, 0.82]], width: 0.028 },
    { line: [[0.47, 0.33], [0.485, 0.2], [0.515, 0.2], [0.53, 0.33], [0.47, 0.33]], width: 0.022 },
    // The bow lies across the strings.
    { line: [[0.05, 0.41], [0.95, 0.51]], width: 0.034, weight: 1.3, part: 'bow' },
    { line: [[0.05, 0.41], [0.07, 0.37], [0.94, 0.47], [0.95, 0.51]], width: 0.018, part: 'bow' },
  ],
  motion: { kind: 'bob', part: 'bow', seconds: 2.4, x: 0.04 },
};
