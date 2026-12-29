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

export const kangaroo: Shape = {
  id: 'kangaroo',
  label: 'Kangaroo',
  family: 'home',
  keywords: ['kangaroo', 'kangaroos', 'wallaby', 'wallabies', 'marsupial', 'marsupials'],
  except: ['kangaroo court'],
  outline: [
    // The head, the back and the thick tail.
    { line: smooth([[0.3, 0.83], [0.23, 0.82], [0.13, 0.75], [0.12, 0.7], [0.2, 0.68], [0.3, 0.67]]), width: 0.036 },
    { line: smooth([[0.29, 0.83], [0.25, 0.94], [0.3, 0.98], [0.35, 0.84]]), width: 0.03 },
    { line: smooth([[0.35, 0.84], [0.4, 0.96], [0.45, 0.93], [0.38, 0.79]]), width: 0.03 },
    { line: smooth([[0.38, 0.79], [0.42, 0.68], [0.56, 0.58], [0.68, 0.42], [0.75, 0.25], [0.85, 0.13], [0.97, 0.1]]), width: 0.04 },
    { line: smooth([[0.97, 0.1], [0.88, 0.05], [0.76, 0.08], [0.68, 0.17]]), width: 0.04 },
    // The chest and the belly.
    { line: smooth([[0.3, 0.67], [0.32, 0.6], [0.35, 0.51]]), width: 0.036 },
    // The haunch and the long foot.
    { line: smooth([[0.5, 0.42], [0.63, 0.38], [0.69, 0.25], [0.62, 0.12], [0.55, 0.05]]), width: 0.036 },
    { line: [[0.55, 0.05], [0.24, 0.04], [0.26, 0.09], [0.46, 0.13]], width: 0.036 },
    // The arm.
    { line: smooth([[0.33, 0.6], [0.23, 0.59], [0.14, 0.62], [0.11, 0.57]]), width: 0.03 },
    // The pouch, and the joey looking out.
    { line: smooth([[0.22, 0.33], [0.34, 0.29], [0.48, 0.34]]), width: 0.03 },
    { line: smooth([[0.22, 0.33], [0.23, 0.22], [0.33, 0.14], [0.46, 0.13]]), width: 0.034 },
    { line: smooth([[0.4, 0.32], [0.4, 0.4], [0.33, 0.44], [0.25, 0.41], [0.19, 0.38], [0.24, 0.33]]), width: 0.026, part: 'joey' },
    { line: [[0.31, 0.44], [0.29, 0.52], [0.36, 0.44], [0.42, 0.49], [0.4, 0.4]], width: 0.02, part: 'joey' },
    { fill: disc(0.29, 0.39, 0.014), weight: 3, part: 'joey' },
    { fill: disc(0.25, 0.76, 0.018), weight: 3 },
  ],
  motion: { kind: 'bob', seconds: 1.4, y: 0.03 },
};
