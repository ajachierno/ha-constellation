import { disc } from './draw';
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

export const cap: Shape = {
  id: 'cap',
  label: 'Baseball cap',
  family: 'home',
  keywords: ['baseball cap', 'baseball caps', 'baseball hat', 'ball cap', 'trucker hat', 'wear a cap'],
  outline: [
    // The crown.
    { line: smooth([[0.06, 0.34], [0.07, 0.52], [0.15, 0.68], [0.28, 0.77], [0.4, 0.79], [0.53, 0.75], [0.63, 0.65], [0.68, 0.52], [0.69, 0.41]]), width: 0.045 },
    { line: smooth([[0.06, 0.34], [0.22, 0.29], [0.42, 0.31], [0.58, 0.37], [0.69, 0.41]]), width: 0.04 },
    // The peak.
    { line: smooth([[0.69, 0.42], [0.82, 0.4], [0.93, 0.33], [0.98, 0.25], [0.9, 0.22], [0.74, 0.25], [0.56, 0.25], [0.42, 0.31]]), width: 0.045 },
    // The button and the seams.
    { fill: disc(0.4, 0.82, 0.035), weight: 1.3 },
    { line: smooth([[0.4, 0.78], [0.48, 0.66], [0.52, 0.5], [0.52, 0.35]]), width: 0.024 },
    { line: smooth([[0.38, 0.78], [0.26, 0.65], [0.21, 0.48], [0.21, 0.31]]), width: 0.024 },
    { arc: [0.37, 0.6, 0.018, 0, 360], width: 0.018 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 9 },
};
