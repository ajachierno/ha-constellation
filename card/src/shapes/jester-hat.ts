import { mirrored, rounded } from './draw';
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

export const jesterHat: Shape = {
  id: 'jester-hat',
  label: 'Jester hat',
  family: 'good news',
  keywords: ['jester', 'jesters', 'jester hat', 'court jester', 'april fools', 'mardi gras', 'prank', 'pranks', 'practical joke'],
  outline: [
    // The two horns that hang over, from the valley beside the middle one round to the band.
    ...mirrored(smooth([[0.37, 0.56], [0.31, 0.7], [0.2, 0.75], [0.1, 0.67], [0.08, 0.49]]), { width: 0.042 }),
    ...mirrored(smooth([[0.08, 0.49], [0.14, 0.52], [0.2, 0.48], [0.23, 0.38], [0.24, 0.24]]), { width: 0.042 }),
    // The one that stands up.
    ...mirrored(smooth([[0.37, 0.56], [0.4, 0.68], [0.46, 0.78], [0.5, 0.86]]), { width: 0.042 }),
    // The seams.
    ...mirrored(smooth([[0.37, 0.56], [0.41, 0.42], [0.42, 0.24]]), { width: 0.024 }),
    { line: rounded(0.2, 0.07, 0.8, 0.22, 0.05), width: 0.042 },
    // The bells.
    { arc: [0.5, 0.92, 0.055, 0, 360], width: 0.036, weight: 1.4 },
    { arc: [0.08, 0.43, 0.055, 0, 360], width: 0.036, weight: 1.4 },
    { arc: [0.92, 0.43, 0.055, 0, 360], width: 0.036, weight: 1.4 },
  ],
  motion: { kind: 'rock', seconds: 2.2, degrees: 10 },
};
