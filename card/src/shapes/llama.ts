import { disc } from './draw';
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

export const llama: Shape = {
  id: 'llama',
  label: 'Llama',
  family: 'home',
  keywords: ['llama', 'llamas', 'alpaca', 'alpacas'],
  except: ['llama model', 'llama models', 'meta llama'],
  outline: [
    // The head, looking left, with its ears up.
    { line: smooth([[0.27, 0.88], [0.18, 0.84], [0.06, 0.8], [0.05, 0.72], [0.14, 0.69], [0.24, 0.7]]), width: 0.04 },
    { line: smooth([[0.27, 0.88], [0.25, 0.98], [0.33, 0.95], [0.35, 0.87]]), width: 0.032 },
    { fill: disc(0.23, 0.79, 0.022), weight: 2.4 },
    // The long neck, the back and the tail.
    { line: smooth([[0.35, 0.87], [0.4, 0.76], [0.4, 0.62], [0.46, 0.54], [0.62, 0.55], [0.8, 0.54], [0.88, 0.45]]), width: 0.042 },
    { line: smooth([[0.88, 0.5], [0.96, 0.5], [0.96, 0.38], [0.89, 0.35]]), width: 0.036 },
    { line: smooth([[0.24, 0.7], [0.24, 0.55], [0.23, 0.42], [0.28, 0.32]]), width: 0.042 },
    // The legs and the shaggy belly.
    { line: [[0.28, 0.32], [0.29, 0.04], [0.37, 0.04], [0.39, 0.27]], width: 0.038 },
    { line: smooth([[0.39, 0.27], [0.45, 0.22], [0.51, 0.27], [0.57, 0.22], [0.63, 0.27], [0.7, 0.24], [0.74, 0.28]]), width: 0.036 },
    { line: [[0.74, 0.28], [0.77, 0.04], [0.85, 0.04], [0.88, 0.3], [0.88, 0.47]], width: 0.038 },
    // A striped blanket.
    { line: [[0.5, 0.55], [0.5, 0.36], [0.74, 0.36], [0.74, 0.55]], width: 0.03 },
    { line: [[0.5, 0.45], [0.56, 0.41], [0.62, 0.47], [0.68, 0.41], [0.74, 0.46]], width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 5 },
};
