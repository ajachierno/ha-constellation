import { disc } from './draw';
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

export const saxophone: Shape = {
  id: 'saxophone',
  label: 'Saxophone',
  family: 'media',
  keywords: ['saxophone', 'sax', 'saxophones', 'saxophonist', 'saxophone solo', 'sax solo', 'alto sax', 'tenor sax', 'jazz band', 'smooth jazz'],
  outline: [
    // The outer side of the body, round the bow and up to the bell, then the inner side.
    { line: smooth([[0.31, 0.86], [0.33, 0.6], [0.35, 0.3], [0.42, 0.12], [0.58, 0.04], [0.74, 0.1], [0.82, 0.26], [0.85, 0.44], [0.96, 0.58]]), width: 0.04 },
    { line: smooth([[0.4, 0.86], [0.44, 0.6], [0.49, 0.36], [0.53, 0.25], [0.59, 0.22], [0.64, 0.28], [0.64, 0.44], [0.55, 0.58]]), width: 0.04 },
    { arc: [0.755, 0.58, 0.205, 0, 360], ry: 0.05, width: 0.034 },
    { line: [[0.29, 0.86], [0.42, 0.86]], width: 0.036 },
    // The neck and the mouthpiece.
    { line: smooth([[0.355, 0.87], [0.34, 0.94], [0.25, 0.95], [0.15, 0.86]]), width: 0.045 },
    { line: [[0.15, 0.86], [0.06, 0.77]], width: 0.07, weight: 1.3 },
    // The keys.
    ...([[0.375, 0.74], [0.39, 0.61], [0.405, 0.48], [0.425, 0.35]] as const).map(([x, y]): Piece => ({ fill: disc(x, y, 0.024), weight: 1.8 })),
    { line: [[0.5, 0.73], [0.53, 0.55]], width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 9 },
};
