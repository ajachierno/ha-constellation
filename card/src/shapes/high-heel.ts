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

export const highHeel: Shape = {
  id: 'high-heel',
  label: 'High heel',
  family: 'home',
  keywords: ['high heel', 'high heels', 'stiletto', 'stilettos', 'in heels', 'wear heels', 'wearing heels', 'pair of heels'],
  outline: [
    // The back, the heel and the arch of the sole.
    { line: smooth([[0.09, 0.86], [0.06, 0.74], [0.07, 0.6], [0.11, 0.5]]), width: 0.045 },
    { line: [[0.07, 0.6], [0.11, 0.36], [0.12, 0.08], [0.17, 0.08], [0.2, 0.34], [0.27, 0.5]], width: 0.038 },
    { line: smooth([[0.11, 0.54], [0.27, 0.51], [0.42, 0.38], [0.56, 0.2], [0.68, 0.1], [0.82, 0.08], [0.97, 0.09]]), width: 0.045 },
    // The opening, and down to the toe.
    { line: smooth([[0.09, 0.86], [0.17, 0.77], [0.3, 0.68], [0.44, 0.53], [0.56, 0.4], [0.68, 0.37]]), width: 0.04 },
    { line: smooth([[0.68, 0.37], [0.8, 0.3], [0.91, 0.2], [0.97, 0.09]]), width: 0.045 },
    // The far edge of the opening.
    { line: smooth([[0.09, 0.86], [0.25, 0.8], [0.42, 0.66], [0.58, 0.49], [0.68, 0.37]]), width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 9 },
};
