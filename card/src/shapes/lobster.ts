import { mirrored } from './draw';
import type { Shape, XY } from './shape';

/** A smooth curve through the points given, or a loop when `closed`. */
const smooth = (points: readonly XY[], closed = false): XY[] => {
  const n = points.length;
  const at = (i: number): XY => (closed ? points[(i + n) % n]! : points[Math.min(n - 1, Math.max(0, i))]!);
  const curve = Array.from({ length: (closed ? n : n - 1) * 6 }, (_, k): XY => {
    const [i, t] = [Math.floor(k / 6), (k % 6) / 6];
    const along = (axis: 0 | 1): number => {
      const [a, b, c, d] = [at(i - 1)[axis], at(i)[axis], at(i + 1)[axis], at(i + 2)[axis]];
      return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    };
    return [along(0), along(1)];
  });
  return [...curve, at(closed ? 0 : n - 1)];
};

export const lobster: Shape = {
  id: 'lobster',
  label: 'Lobster',
  family: 'home',
  keywords: ['lobster', 'lobsters', 'lobster tail', 'lobster roll', 'crawfish', 'crayfish'],
  except: ['red lobster'],
  outline: [
    // The body, seen from above.
    { line: smooth([[0.5, 0.69], [0.59, 0.61], [0.62, 0.5], [0.59, 0.4], [0.5, 0.38], [0.41, 0.4], [0.38, 0.5], [0.41, 0.61]], true), width: 0.038 },
    // The jointed tail and its fan.
    ...mirrored(smooth([[0.41, 0.39], [0.41, 0.28], [0.45, 0.16]]), { width: 0.036 }),
    { line: smooth([[0.41, 0.32], [0.5, 0.295], [0.59, 0.32]]), width: 0.026 },
    { line: smooth([[0.415, 0.25], [0.5, 0.225], [0.585, 0.25]]), width: 0.026 },
    { line: smooth([[0.44, 0.18], [0.5, 0.16], [0.56, 0.18]]), width: 0.026 },
    ...mirrored(smooth([[0.46, 0.16], [0.34, 0.15], [0.3, 0.06], [0.4, 0.05], [0.47, 0.13]]), { width: 0.032 }),
    { line: smooth([[0.48, 0.14], [0.45, 0.04], [0.5, 0.02], [0.55, 0.04], [0.52, 0.14]]), width: 0.03 },
    // The arms and the big claws.
    ...mirrored(smooth([[0.41, 0.6], [0.29, 0.58], [0.21, 0.66]]), { width: 0.038 }),
    ...mirrored(smooth([[0.21, 0.66], [0.09, 0.71], [0.07, 0.85], [0.15, 0.97]]), { width: 0.038 }),
    ...mirrored([[0.15, 0.97], [0.19, 0.82], [0.28, 0.93]], { width: 0.034 }),
    ...mirrored(smooth([[0.28, 0.93], [0.31, 0.8], [0.28, 0.7], [0.21, 0.66]]), { width: 0.038 }),
    // The feelers and the legs.
    ...mirrored(smooth([[0.47, 0.68], [0.42, 0.8], [0.44, 0.96]]), { width: 0.022 }),
    ...mirrored([[0.38, 0.53], [0.24, 0.5], [0.16, 0.42]], { width: 0.026 }),
    ...mirrored([[0.38, 0.47], [0.26, 0.41], [0.2, 0.32]], { width: 0.026 }),
    ...mirrored([[0.4, 0.42], [0.31, 0.33], [0.27, 0.24]], { width: 0.026 }),
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 6 },
};
