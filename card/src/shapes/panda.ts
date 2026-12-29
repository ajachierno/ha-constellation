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

const EAR = smooth([[0.13, 0.72], [0.06, 0.82], [0.1, 0.93], [0.22, 0.95], [0.32, 0.86], [0.22, 0.81]], true);
const PATCH = smooth([[0.38, 0.6], [0.44, 0.53], [0.38, 0.42], [0.27, 0.35], [0.2, 0.42], [0.27, 0.55]], true);

export const panda: Shape = {
  id: 'panda',
  label: 'Panda',
  family: 'home',
  keywords: ['panda', 'pandas', 'giant panda', 'panda bear', 'panda cub'],
  except: ['panda express', 'red panda', 'red pandas'],
  outline: [
    { arc: [0.5, 0.45, 0.41, 0, 360], ry: 0.37, width: 0.042 },
    // Dark ears.
    { fill: EAR, weight: 1.1 },
    { fill: EAR.map(([x, y]): XY => [1 - x, y]), weight: 1.1 },
    // Dark patches round the eyes.
    { fill: PATCH, weight: 1 },
    { fill: PATCH.map(([x, y]): XY => [1 - x, y]), weight: 1 },
    { fill: disc(0.355, 0.5, 0.026), weight: 5 },
    { fill: disc(0.645, 0.5, 0.026), weight: 5 },
    { fill: smooth([[0.43, 0.35], [0.5, 0.37], [0.57, 0.35], [0.5, 0.28]], true), weight: 1.6 },
    { line: smooth([[0.38, 0.23], [0.44, 0.2], [0.5, 0.28], [0.56, 0.2], [0.62, 0.23]]), width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 8 },
};
