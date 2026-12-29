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

export const boxingGlove: Shape = {
  id: 'boxing-glove',
  label: 'Boxing glove',
  family: 'good news',
  keywords: ['boxing', 'boxing glove', 'boxing gloves', 'boxing match', 'boxer', 'boxers', 'heavyweight', 'title fight', 'kickboxing'],
  except: ['boxing day', 'boxer shorts'],
  outline: [
    // The fist, from the cuff up and over to the thumb.
    { line: smooth([[0.32, 0.28], [0.22, 0.4], [0.14, 0.56], [0.13, 0.74], [0.22, 0.89], [0.4, 0.95], [0.6, 0.93], [0.74, 0.83], [0.78, 0.68]]), width: 0.045 },
    // The thumb, folded across the front.
    { line: smooth([[0.68, 0.28], [0.79, 0.38], [0.88, 0.52], [0.87, 0.65], [0.78, 0.69], [0.69, 0.62], [0.61, 0.54], [0.48, 0.52]]), width: 0.045 },
    // The fold where the fingers close.
    { line: smooth([[0.27, 0.62], [0.36, 0.68], [0.5, 0.69], [0.6, 0.67]]), width: 0.028 },
    { line: rounded(0.27, 0.05, 0.73, 0.26, 0.05), width: 0.045 },
    { line: [[0.29, 0.155], [0.71, 0.155]], width: 0.026 },
  ],
  motion: [
    { kind: 'shift', seconds: 1.6, y: 0.03 },
    { kind: 'rock', seconds: 3.2, degrees: 8 },
  ],
};
