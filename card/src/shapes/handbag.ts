import { rounded } from './draw';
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

export const handbag: Shape = {
  id: 'handbag',
  label: 'Handbag',
  family: 'home',
  keywords: ['handbag', 'handbags', 'tote bag', 'tote bags', 'shoulder bag', 'clutch bag', 'designer bag'],
  outline: [
    // The body, wider at the base.
    { line: smooth([[0.16, 0.56], [0.1, 0.36], [0.05, 0.14], [0.1, 0.06], [0.3, 0.05], [0.7, 0.05], [0.9, 0.06], [0.95, 0.14], [0.9, 0.36], [0.84, 0.56]]), width: 0.045 },
    { line: [[0.16, 0.56], [0.84, 0.56]], width: 0.04 },
    // The flap and the clasp.
    { line: smooth([[0.16, 0.56], [0.18, 0.4], [0.28, 0.32], [0.5, 0.29], [0.72, 0.32], [0.82, 0.4], [0.84, 0.56]]), width: 0.036 },
    { line: rounded(0.44, 0.22, 0.56, 0.36, 0.03), width: 0.034, weight: 1.3 },
    // The handle and its rings.
    { line: smooth([[0.28, 0.6], [0.29, 0.78], [0.37, 0.91], [0.5, 0.95], [0.63, 0.91], [0.71, 0.78], [0.72, 0.6]]), width: 0.045 },
    { line: smooth([[0.35, 0.58], [0.36, 0.75], [0.42, 0.84], [0.5, 0.87], [0.58, 0.84], [0.64, 0.75], [0.65, 0.58]]), width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 8 },
};
