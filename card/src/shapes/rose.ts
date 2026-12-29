import { around } from './draw';
import type { Shape, XY } from './shape';

/** A smooth curve through the points given. */
const smooth = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((end, i) => {
    const [before, start, after] = [points[i - 1] ?? points[i]!, points[i]!, points[i + 2] ?? end];
    return Array.from({ length: 7 }, (_, k): XY => {
      const t = k / 6;
      const along = (axis: 0 | 1): number => {
        const [a, b, c, d] = [before[axis], start[axis], end[axis], after[axis]];
        return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
      };
      return [along(0), along(1)];
    }).slice(i ? 1 : 0);
  });
/** A pointed blade from `a` to `b` and back, `half` its length wide to each side. */
const blade = ([ax, ay]: XY, [bx, by]: XY, half: number): XY[] =>
  Array.from({ length: 21 }, (_, i): XY => {
    const t = i <= 10 ? i / 10 : 2 - i / 10;
    const off = half * Math.sin(Math.PI * t) * (i <= 10 ? 1 : -1);
    return [ax + (bx - ax) * t - (by - ay) * off, ay + (by - ay) * t + (bx - ax) * off];
  });

/** The rolled heart of the bloom. */
const heart = Array.from({ length: 41 }, (_, i): XY => {
  const [x, y] = around([0, 0], 0.02 + (i / 40) * 0.12, 90 + i * 18);
  return [0.5 + x, 0.79 + y * 0.8];
});

export const rose: Shape = {
  id: 'rose',
  label: 'Rose',
  family: 'home',
  keywords: ['roses', 'a rose', 'red rose', 'red roses', 'dozen roses', 'rose bush', 'rose bushes', 'rose garden', 'rose petals', 'long stemmed roses'],
  outline: [
    { line: heart, width: 0.028 },
    // The outer petals, and two folded across the front.
    { line: smooth([[0.38, 0.86], [0.27, 0.87], [0.23, 0.7], [0.33, 0.52], [0.5, 0.46], [0.67, 0.52], [0.77, 0.7], [0.73, 0.87], [0.62, 0.86]]), width: 0.042 },
    { line: smooth([[0.27, 0.87], [0.34, 0.7], [0.48, 0.6], [0.65, 0.53]]), width: 0.034 },
    { line: smooth([[0.73, 0.87], [0.67, 0.71], [0.55, 0.575]]), width: 0.034 },
    // The stem with its thorns.
    { line: [[0.5, 0.46], [0.5, 0.02]], width: 0.04 },
    { line: [[0.5, 0.38], [0.56, 0.41]], width: 0.028 },
    { line: [[0.5, 0.12], [0.44, 0.15]], width: 0.028 },
    { line: blade([0.5, 0.24], [0.2, 0.36], 0.24), width: 0.032 },
    { line: blade([0.5, 0.14], [0.8, 0.28], 0.24), width: 0.032 },
  ],
  motion: { kind: 'rock', seconds: 4, degrees: 6 },
};
