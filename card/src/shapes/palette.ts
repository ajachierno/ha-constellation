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

const PAINTS: readonly XY[] = [[0.2, 0.42], [0.25, 0.64], [0.45, 0.77], [0.67, 0.73], [0.79, 0.57]];

export const palette: Shape = {
  id: 'palette',
  label: 'Paint palette',
  family: 'home',
  keywords: ['painting', 'paintings', 'painter', 'paint colors', 'artist', 'artwork', 'art project', 'watercolor', 'color palette'],
  outline: [
    // Round, with a bite out of the lower right.
    {
      line: smooth([
        [0.52, 0.08], [0.33, 0.1], [0.14, 0.22], [0.04, 0.42], [0.08, 0.66], [0.25, 0.85], [0.5, 0.92], [0.75, 0.86], [0.92, 0.7],
        [0.96, 0.52], [0.88, 0.39], [0.74, 0.36], [0.63, 0.33], [0.6, 0.24], [0.61, 0.14], [0.52, 0.08],
     ]),
      width: 0.045,
      weight: 1.3,
    },
    // The hole for the thumb.
    { arc: [0.41, 0.26, 0.07, 0, 360], width: 0.032 },
    ...PAINTS.map(([x, y], i): Piece => ({ fill: disc(x, y, 0.062), weight: 1.1, part: `paint${i + 1}` })),
 ],
  motion: { kind: 'signal', parts: PAINTS.map((_, i) => `paint${i + 1}`), seconds: 3, low: 0.35 },
};
