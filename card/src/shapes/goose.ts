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

export const goose: Shape = {
  id: 'goose',
  label: 'Goose',
  family: 'home',
  keywords: ['goose', 'geese', 'gosling', 'goslings', 'canada geese', 'canadian geese'],
  except: ['goose bumps', 'goose egg', 'goose chase', 'mother goose', 'ryan gosling', 'goose down', 'golden goose'],
  outline: [
    // The upright neck, back then front.
    { line: smooth([[0.79, 0.93], [0.68, 0.96], [0.59, 0.88], [0.59, 0.72], [0.56, 0.58], [0.44, 0.53], [0.24, 0.52], [0.03, 0.58]]), width: 0.042 },
    { line: smooth([[0.78, 0.8], [0.72, 0.74], [0.72, 0.6], [0.78, 0.45], [0.73, 0.3], [0.55, 0.21], [0.34, 0.24], [0.16, 0.38], [0.03, 0.58]]), width: 0.042 },
    // The beak, open to honk.
    { line: [[0.79, 0.93], [0.98, 0.93], [0.82, 0.86]], width: 0.034 },
    { line: [[0.82, 0.86], [0.95, 0.77], [0.78, 0.8]], width: 0.034 },
    { fill: disc(0.7, 0.88, 0.024), weight: 2.4 },
    // The dark neck, and where it ends.
    { fill: [[0.61, 0.78], [0.7, 0.75], [0.7, 0.61], [0.65, 0.58], [0.6, 0.61], [0.61, 0.7]], weight: 0.9 },
    { line: smooth([[0.57, 0.6], [0.65, 0.56], [0.73, 0.59]]), width: 0.03 },
    { line: smooth([[0.6, 0.42], [0.46, 0.33], [0.3, 0.36], [0.17, 0.47]]), width: 0.03 },
    // The webbed feet.
    { line: [[0.46, 0.21], [0.46, 0.06], [0.58, 0.03], [0.4, 0.03], [0.46, 0.06]], width: 0.028 },
    { line: [[0.62, 0.23], [0.66, 0.06], [0.78, 0.03], [0.6, 0.03], [0.66, 0.06]], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 6 },
};
