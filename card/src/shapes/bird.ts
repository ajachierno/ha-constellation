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

export const bird: Shape = {
  id: 'bird',
  label: 'Bird',
  family: 'home',
  keywords: ['bird', 'birds', 'bird feeder', 'birdhouse', 'parrot', 'parakeet'],
  outline: [
    { line: smooth([[0.83, 0.77], [0.74, 0.88], [0.6, 0.87], [0.5, 0.75], [0.38, 0.62], [0.22, 0.52], [0.03, 0.46]]), width: 0.042 },
    { line: [[0.03, 0.46], [0.06, 0.34], [0.24, 0.38]], width: 0.042 },
    { line: smooth([[0.24, 0.38], [0.36, 0.27], [0.54, 0.23], [0.72, 0.32], [0.82, 0.5], [0.84, 0.66]]), width: 0.042 },
    { line: [[0.83, 0.77], [0.98, 0.7], [0.84, 0.66]], width: 0.036 },
    { fill: disc(0.71, 0.75, 0.032), weight: 2.4 },
    { line: smooth([[0.64, 0.56], [0.5, 0.56], [0.36, 0.48], [0.22, 0.42], [0.36, 0.36], [0.54, 0.38]], true), width: 0.03, part: 'wing' },
    { line: [[0.48, 0.23], [0.48, 0.09]], width: 0.026 },
    { line: [[0.6, 0.25], [0.6, 0.09]], width: 0.026 },
    { line: smooth([[0.2, 0.06], [0.5, 0.085], [0.88, 0.06]]), width: 0.036 },
  ],
  motion: [
    { kind: 'flap', part: 'wing', hinge: 0.55, seconds: 1.6, degrees: 50 },
    { kind: 'rock', seconds: 3.2, degrees: 5 },
  ],
};
