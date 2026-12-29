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

export const dolphin: Shape = {
  id: 'dolphin',
  label: 'Dolphin',
  family: 'home',
  keywords: ['dolphin', 'dolphins', 'porpoise', 'porpoises', 'bottlenose'],
  except: ['miami dolphins', 'dolphins game', 'dolphins play', 'dolphins won', 'dolphins lost'],
  outline: [
    // Leaping to the left: the beak, the brow and the back.
    { line: smooth([[0.03, 0.4], [0.09, 0.45], [0.16, 0.48]]), width: 0.036 },
    { line: smooth([[0.16, 0.48], [0.2, 0.6], [0.32, 0.72], [0.45, 0.77]]), width: 0.042 },
    { line: smooth([[0.45, 0.77], [0.53, 0.89], [0.66, 0.93], [0.62, 0.83], [0.63, 0.73]]), width: 0.04 },
    { line: smooth([[0.63, 0.73], [0.76, 0.61], [0.83, 0.45], [0.85, 0.28]]), width: 0.042 },
    // The tail.
    { line: smooth([[0.85, 0.28], [0.94, 0.23], [0.98, 0.12], [0.89, 0.13], [0.82, 0.18]]), width: 0.038 },
    { line: smooth([[0.82, 0.18], [0.75, 0.1], [0.64, 0.07], [0.67, 0.18], [0.77, 0.27]]), width: 0.038 },
    { line: smooth([[0.77, 0.27], [0.71, 0.4], [0.58, 0.48], [0.44, 0.47]]), width: 0.042 },
    { line: smooth([[0.3, 0.43], [0.2, 0.38], [0.1, 0.35], [0.03, 0.4]]), width: 0.038 },
    { line: smooth([[0.44, 0.47], [0.43, 0.35], [0.33, 0.22], [0.28, 0.3], [0.3, 0.43]]), width: 0.038 },
    { line: smooth([[0.05, 0.4], [0.14, 0.41], [0.21, 0.46]]), width: 0.022 },
    { fill: disc(0.25, 0.54, 0.026), weight: 2.8 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 10 },
};
