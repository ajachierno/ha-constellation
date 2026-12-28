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

export const dinosaur: Shape = {
  id: 'dinosaur',
  label: 'Dinosaur',
  family: 'home',
  keywords: ['dinosaur', 'dinosaurs', 'jurassic'],
  outline: [
    // Head and neck, the back, and down to the tip of the tail.
    { line: smooth([[0.97, 0.82], [0.9, 0.9], [0.8, 0.93], [0.7, 0.86], [0.66, 0.7], [0.6, 0.56], [0.46, 0.57], [0.32, 0.5], [0.2, 0.36], [0.02, 0.3]]), width: 0.042 },
    { line: smooth([[0.97, 0.82], [0.9, 0.79], [0.81, 0.78], [0.78, 0.66], [0.79, 0.5], [0.76, 0.36]]), width: 0.042 },
    { line: [[0.76, 0.36], [0.76, 0.08], [0.63, 0.08], [0.62, 0.24]], width: 0.042 },
    { line: smooth([[0.62, 0.24], [0.52, 0.21], [0.42, 0.24]]), width: 0.042 },
    { line: [[0.42, 0.24], [0.42, 0.08], [0.29, 0.08], [0.28, 0.27]], width: 0.042 },
    { line: smooth([[0.28, 0.27], [0.16, 0.22], [0.02, 0.3]]), width: 0.042 },
    { fill: disc(0.83, 0.86, 0.022), weight: 2.6 },
    { fill: disc(0.42, 0.45, 0.022), weight: 1.6 },
    { fill: disc(0.52, 0.4, 0.022), weight: 1.6 },
    { fill: disc(0.62, 0.45, 0.022), weight: 1.6 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 5 },
};
