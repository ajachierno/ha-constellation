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

export const seahorse: Shape = {
  id: 'seahorse',
  label: 'Seahorse',
  family: 'home',
  keywords: ['seahorse', 'seahorses', 'sea horse', 'sea horses'],
  outline: [
    // The back, down to the curled tail.
    { line: smooth([[0.4, 0.88], [0.52, 0.89], [0.61, 0.8], [0.61, 0.68], [0.68, 0.55], [0.7, 0.42], [0.63, 0.29], [0.57, 0.18], [0.5, 0.07], [0.37, 0.03], [0.26, 0.09], [0.26, 0.2], [0.36, 0.23], [0.4, 0.15]]), width: 0.042 },
    // The snout and the belly.
    { line: smooth([[0.4, 0.88], [0.33, 0.8], [0.22, 0.75], [0.1, 0.72], [0.1, 0.65], [0.22, 0.66], [0.36, 0.67], [0.44, 0.62], [0.38, 0.5], [0.4, 0.37], [0.49, 0.27], [0.51, 0.18], [0.46, 0.11]]), width: 0.042 },
    { fill: disc(0.43, 0.78, 0.028), weight: 2.4 },
    // The crest.
    { line: [[0.41, 0.89], [0.4, 0.98], [0.48, 0.92], [0.55, 0.98], [0.56, 0.87], [0.66, 0.87], [0.62, 0.78]], width: 0.03 },
    { line: smooth([[0.68, 0.57], [0.84, 0.6], [0.88, 0.48], [0.83, 0.37], [0.69, 0.38]]), width: 0.032, part: 'fin' },
    { line: [[0.71, 0.48], [0.82, 0.48]], width: 0.02, part: 'fin' },
    // The rings of the body.
    { line: smooth([[0.4, 0.54], [0.52, 0.52], [0.65, 0.57]]), width: 0.024 },
    { line: smooth([[0.4, 0.43], [0.53, 0.41], [0.67, 0.45]]), width: 0.024 },
    { line: smooth([[0.45, 0.33], [0.54, 0.31], [0.63, 0.34]]), width: 0.024 },
  ],
  motion: [
    { kind: 'pulse', part: 'fin', centre: [0.69, 0.48], seconds: 0.8, amount: 0.12 },
    { kind: 'bob', seconds: 3.4, y: 0.03 },
  ],
};
