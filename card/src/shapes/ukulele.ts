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

/** One side of the plump body, from the foot to the neck, out from the middle. */
const half = [[0, 0.03], [0.17, 0.04], [0.28, 0.12], [0.29, 0.23], [0.22, 0.32], [0.19, 0.39], [0.23, 0.47], [0.21, 0.56], [0.13, 0.61], [0.045, 0.615]] as const;
const side = (sign: 1 | -1): Piece[] => [
  { line: smooth(half.map(([out, y]): XY => [0.5 + sign * out, y])), width: 0.045, weight: 1.2 },
  { line: [[0.5 + sign * 0.045, 0.615], [0.5 + sign * 0.045, 0.81]], width: 0.03 },
  ...[0.86, 0.93].map((y): Piece => ({ line: [[0.5 + sign * 0.085, y], [0.5 + sign * 0.15, y]], width: 0.04, weight: 1.2 })),
];

export const ukulele: Shape = {
  id: 'ukulele',
  label: 'Ukulele',
  family: 'media',
  keywords: ['ukulele', 'ukuleles', 'ukulele lesson', 'ukulele lessons', 'ukulele player', 'ukulele chords', 'uke', 'hawaiian music', 'island music'],
  outline: [
    ...side(1),
    ...side(-1),
    { arc: [0.5, 0.42, 0.085, 0, 360], width: 0.032 },
    { line: [[0.38, 0.18], [0.62, 0.18]], width: 0.045, weight: 1.2 },
    // The frets, then the head.
    { line: [[0.46, 0.68], [0.54, 0.68]], width: 0.022 },
    { line: [[0.46, 0.75], [0.54, 0.75]], width: 0.022 },
    { line: [[0.455, 0.81], [0.415, 0.84], [0.41, 0.97], [0.59, 0.97], [0.585, 0.84], [0.545, 0.81], [0.455, 0.81]], width: 0.034 },
    // The strings, below and above the sound hole.
    ...[0.475, 0.525].map((x): Piece => ({ line: [[x, 0.18], [x, 0.81]], width: 0.014 })),
  ],
  motion: { kind: 'rock', seconds: 2, degrees: 12 },
};
