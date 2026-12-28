import type { Piece, Shape, XY } from './shape';

const TILT = (42 * Math.PI) / 180;
/** A place on the guitar: `up` from the foot of the body along the neck, and `side` to the right of the strings. */
const at = (up: number, side: number): XY => [
  0.14 + up * Math.sin(TILT) + side * Math.cos(TILT),
  0.095 + up * Math.cos(TILT) - side * Math.sin(TILT),
];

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

/** One side of the body, from the foot to the neck. */
const half = [[0, 0], [0.015, 0.11], [0.08, 0.195], [0.18, 0.215], [0.27, 0.175], [0.34, 0.135], [0.42, 0.155], [0.5, 0.15], [0.555, 0.09], [0.565, 0.03]] as const;
const side = (sign: 1 | -1): Piece => ({ line: smooth(half.map(([up, out]) => at(up, out * sign))), width: 0.042, weight: 1.2 });

export const guitar: Shape = {
  id: 'guitar',
  label: 'Guitar',
  family: 'media',
  keywords: ['guitar', 'guitars', 'guitar lesson', 'guitar lessons', 'guitarist', 'ukulele', 'rock music', 'country music'],
  outline: [
    side(1),
    side(-1),
    { arc: [...at(0.37, 0), 0.065, 0, 360], width: 0.03 },
    { line: [at(0.15, -0.08), at(0.15, 0.08)], width: 0.04 },
    // The neck, then the head with its pegs.
    { line: [at(0.565, -0.032), at(0.96, -0.032)], width: 0.028 },
    { line: [at(0.565, 0.032), at(0.96, 0.032)], width: 0.028 },
    { line: [at(0.96, -0.032), at(0.98, -0.055), at(1.12, -0.06), at(1.12, 0.06), at(0.98, 0.055), at(0.96, 0.032), at(0.96, -0.032)], width: 0.03 },
    ...[1.01, 1.08].flatMap((up): Piece[] => [
      { line: [at(up, -0.06), at(up, -0.1)], width: 0.028 },
      { line: [at(up, 0.06), at(up, 0.1)], width: 0.028 },
    ]),
    { line: [at(0.15, 0), at(0.96, 0)], width: 0.015 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 9 },
};
