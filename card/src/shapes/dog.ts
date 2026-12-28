import { disc, mirrored } from './draw';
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

export const dog: Shape = {
  id: 'dog',
  label: 'Dog',
  family: 'home',
  keywords: ['dog', 'dogs', 'puppy', 'puppies', 'dog walk', 'dog food'],
  except: ['dog days'],
  outline: [
    { arc: [0.5, 0.52, 0.27, 0, 360], ry: 0.36, width: 0.042 },
    // Long ears that hang down.
    ...mirrored(smooth([[0.36, 0.84], [0.2, 0.87], [0.07, 0.68], [0.05, 0.42], [0.14, 0.32], [0.22, 0.44], [0.27, 0.68]]), { width: 0.042 }),
    { fill: disc(0.4, 0.6, 0.036), weight: 2.2 },
    { fill: disc(0.6, 0.6, 0.036), weight: 2.2 },
    { fill: smooth([[0.41, 0.46], [0.5, 0.48], [0.59, 0.46], [0.5, 0.37]], true), weight: 1.8 },
    { line: [[0.5, 0.38], [0.5, 0.31]], width: 0.026 },
    { line: smooth([[0.35, 0.34], [0.42, 0.28], [0.5, 0.31], [0.58, 0.28], [0.65, 0.34]]), width: 0.028 },
    { line: smooth([[0.44, 0.28], [0.44, 0.1], [0.5, 0.04], [0.56, 0.1], [0.56, 0.28]]), width: 0.028, part: 'tongue' },
  ],
  motion: [
    { kind: 'rock', seconds: 3, degrees: 7 },
    { kind: 'bob', part: 'tongue', seconds: 0.9, y: 0.012 },
  ],
};
