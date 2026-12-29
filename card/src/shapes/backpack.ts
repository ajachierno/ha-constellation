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

export const backpack: Shape = {
  id: 'backpack',
  label: 'Backpack',
  family: 'travel',
  keywords: ['backpack', 'backpacks', 'school bag', 'school bags', 'book bag', 'rucksack', 'knapsack'],
  outline: [
    // The body and the handle.
    { line: smooth([[0.2, 0.08], [0.18, 0.3], [0.18, 0.6], [0.24, 0.78], [0.38, 0.86], [0.5, 0.87], [0.62, 0.86], [0.76, 0.78], [0.82, 0.6], [0.82, 0.3], [0.8, 0.08]]), width: 0.045 },
    { line: [[0.2, 0.08], [0.24, 0.05], [0.76, 0.05], [0.8, 0.08]], width: 0.045 },
    { line: smooth([[0.39, 0.86], [0.41, 0.95], [0.5, 0.97], [0.59, 0.95], [0.61, 0.86]]), width: 0.036 },
    // The front pocket and the zip above it.
    { line: rounded(0.28, 0.12, 0.72, 0.42, 0.06), width: 0.036 },
    { line: [[0.29, 0.32], [0.71, 0.32]], width: 0.022 },
    { line: [[0.5, 0.32], [0.5, 0.24]], width: 0.03, weight: 1.4 },
    { arc: [0.5, 0.54, 0.24, 15, 165], ry: 0.2, width: 0.026 },
    { line: [[0.35, 0.7], [0.32, 0.6]], width: 0.03, weight: 1.4 },
    // The side pockets.
    ...mirrored(smooth([[0.18, 0.4], [0.07, 0.36], [0.06, 0.22], [0.08, 0.11], [0.19, 0.1]]), { width: 0.034 }),
  ],
  motion: { kind: 'bob', seconds: 1.8, y: 0.025 },
};
