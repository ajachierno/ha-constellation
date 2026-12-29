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

export const crow: Shape = {
  id: 'crow',
  label: 'Crow',
  family: 'home',
  keywords: ['crow', 'crows', 'raven', 'magpie', 'magpies', 'blackbird', 'blackbirds'],
  except: ['crow bar', 'the crow flies', 'sheryl crow', 'eat crow'],
  outline: [
    // The head and back, down to the long tail.
    { line: smooth([[0.74, 0.84], [0.65, 0.92], [0.53, 0.89], [0.46, 0.77], [0.36, 0.64], [0.24, 0.45], [0.05, 0.2]]), width: 0.042 },
    { line: [[0.05, 0.2], [0.13, 0.15], [0.2, 0.18], [0.3, 0.28]], width: 0.042 },
    { line: smooth([[0.3, 0.28], [0.46, 0.25], [0.62, 0.34], [0.71, 0.5], [0.71, 0.64], [0.73, 0.73]]), width: 0.042 },
    // The stout beak, open to caw.
    { line: smooth([[0.74, 0.86], [0.86, 0.87], [0.97, 0.79]]), width: 0.036 },
    { line: [[0.97, 0.79], [0.77, 0.78], [0.92, 0.68], [0.73, 0.73]], width: 0.034 },
    { fill: disc(0.64, 0.82, 0.026), weight: 2.4 },
    // The black wing.
    { fill: smooth([[0.58, 0.6], [0.45, 0.62], [0.33, 0.48], [0.17, 0.26], [0.36, 0.33], [0.53, 0.43]], true), weight: 0.75 },
    { line: smooth([[0.58, 0.6], [0.45, 0.62], [0.33, 0.48], [0.17, 0.26], [0.36, 0.33], [0.53, 0.43]], true), width: 0.026 },
    { line: [[0.44, 0.26], [0.46, 0.1]], width: 0.028 },
    { line: [[0.55, 0.29], [0.57, 0.1]], width: 0.028 },
    { line: smooth([[0.24, 0.06], [0.54, 0.085], [0.92, 0.05]]), width: 0.038 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 6 },
};
