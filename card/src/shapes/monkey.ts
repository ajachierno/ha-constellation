import { disc, mirrored } from './draw';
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

export const monkey: Shape = {
  id: 'monkey',
  label: 'Monkey',
  family: 'home',
  keywords: ['monkey', 'monkeys', 'chimp', 'chimps', 'chimpanzee', 'chimpanzees', 'baboon', 'orangutan'],
  except: ['monkey bars', 'monkey business', 'monkey wrench', 'monkey around', 'monkeying around', 'monkey bread', 'arctic monkeys'],
  outline: [
    { arc: [0.5, 0.5, 0.34, 0, 360], ry: 0.38, width: 0.042 },
    // Big round ears.
    { arc: [0.13, 0.52, 0.11, 50, 310], ry: 0.13, width: 0.04 },
    { arc: [0.87, 0.52, 0.11, -130, 130], ry: 0.13, width: 0.04 },
    // The bare face.
    ...mirrored(smooth([[0.5, 0.67], [0.4, 0.73], [0.28, 0.67], [0.28, 0.53], [0.31, 0.45], [0.26, 0.35], [0.34, 0.24], [0.5, 0.21]]), { width: 0.028 }),
    { fill: disc(0.39, 0.58, 0.036), weight: 2.4 },
    { fill: disc(0.61, 0.58, 0.036), weight: 2.4 },
    { fill: disc(0.465, 0.44, 0.016), weight: 3 },
    { fill: disc(0.535, 0.44, 0.016), weight: 3 },
    { line: smooth([[0.33, 0.36], [0.41, 0.29], [0.5, 0.27], [0.59, 0.29], [0.67, 0.36]]), width: 0.03 },
    { line: smooth([[0.5, 0.88], [0.44, 0.95], [0.38, 0.95]]), width: 0.028 },
    { line: smooth([[0.52, 0.88], [0.54, 0.97], [0.62, 0.97]]), width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 9 },
};
