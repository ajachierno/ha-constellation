import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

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

export const shark: Shape = {
  id: 'shark',
  label: 'Shark',
  family: 'home',
  keywords: ['shark', 'sharks', 'shark attack'],
  // The maker of vacuums, and the show.
  except: ['shark vacuum', 'shark robot', 'shark tank'],
  outline: [
    { line: smooth([[0.98, 0.52], [0.84, 0.62], [0.66, 0.66]]), width: 0.042 },
    { line: smooth([[0.66, 0.66], [0.56, 0.78], [0.42, 0.88]]), width: 0.042 },
    { line: smooth([[0.42, 0.88], [0.45, 0.76], [0.43, 0.65]]), width: 0.042 },
    { line: smooth([[0.43, 0.65], [0.28, 0.58], [0.17, 0.5]]), width: 0.042 },
    { line: smooth([[0.17, 0.5], [0.12, 0.66], [0.02, 0.79]]), width: 0.042, part: 'tail' },
    { line: smooth([[0.02, 0.79], [0.07, 0.5], [0.03, 0.26]]), width: 0.042, part: 'tail' },
    { line: smooth([[0.03, 0.26], [0.12, 0.33], [0.17, 0.42]]), width: 0.042, part: 'tail' },
    { line: smooth([[0.17, 0.42], [0.32, 0.35], [0.52, 0.31], [0.74, 0.32], [0.83, 0.37]]), width: 0.042 },
    { line: smooth([[0.98, 0.52], [0.93, 0.45], [0.88, 0.43]]), width: 0.042 },
    // The mouth and its teeth.
    { line: [[0.83, 0.37], [0.72, 0.44], [0.88, 0.43]], width: 0.028 },
    { line: [[0.62, 0.32], [0.44, 0.12], [0.46, 0.32]], width: 0.038 },
    ...[0, 1, 2].map((i): Piece => ({ line: smooth([[0.6 - i * 0.06, 0.55], [0.575 - i * 0.06, 0.48], [0.6 - i * 0.06, 0.41]]), width: 0.022 })),
    { fill: disc(0.79, 0.54, 0.026), weight: 2.4 },
  ],
  motion: [
    { kind: 'sway', seconds: 3, degrees: 24 },
    { kind: 'bob', seconds: 4, x: 0.02 },
  ],
};
