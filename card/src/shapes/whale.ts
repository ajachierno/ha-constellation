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

export const whale: Shape = {
  id: 'whale',
  label: 'Whale',
  family: 'home',
  keywords: ['whale', 'whales', 'whale song', 'whale sounds'],
  outline: [
    { line: smooth([[0.04, 0.34], [0.08, 0.52], [0.24, 0.62], [0.44, 0.6], [0.6, 0.45], [0.73, 0.4], [0.82, 0.55]]), width: 0.044 },
    { line: smooth([[0.04, 0.34], [0.1, 0.17], [0.28, 0.08], [0.52, 0.08], [0.76, 0.18], [0.88, 0.36], [0.89, 0.54]]), width: 0.044 },
    // The two halves of the tail.
    { line: smooth([[0.82, 0.55], [0.7, 0.62], [0.67, 0.76], [0.78, 0.75], [0.86, 0.66]]), width: 0.042 },
    { line: smooth([[0.89, 0.54], [0.98, 0.62], [0.98, 0.77], [0.91, 0.74], [0.86, 0.66]]), width: 0.042 },
    { line: smooth([[0.05, 0.3], [0.18, 0.28], [0.32, 0.33]]), width: 0.03 },
    { fill: disc(0.27, 0.42, 0.028), weight: 2.4 },
    { line: smooth([[0.44, 0.24], [0.5, 0.14], [0.6, 0.17], [0.56, 0.26]]), width: 0.028 },
    // The spout.
    { line: [[0.28, 0.7], [0.28, 0.84]], width: 0.032, part: 'spout' },
    { line: smooth([[0.28, 0.84], [0.22, 0.95], [0.12, 0.92], [0.12, 0.82]]), width: 0.032, part: 'spout' },
    { line: smooth([[0.28, 0.84], [0.34, 0.95], [0.44, 0.92], [0.44, 0.82]]), width: 0.032, part: 'spout' },
  ],
  motion: [
    { kind: 'rock', seconds: 4, degrees: 5 },
    { kind: 'pulse', part: 'spout', centre: [0.28, 0.7], seconds: 1.6, amount: 0.12 },
  ],
};
