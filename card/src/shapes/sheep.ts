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

/** Round the middle of the fleece, where one curl meets the next. */
const CURLS = Array.from({ length: 11 }, (_, i): XY => {
  const angle = ((i * 360) / 11) * (Math.PI / 180);
  return [0.61 + 0.3 * Math.cos(angle), 0.58 + 0.24 * Math.sin(angle)];
});

export const sheep: Shape = {
  id: 'sheep',
  label: 'Sheep',
  family: 'home',
  keywords: ['sheep', 'lambs', 'baby lamb', 'ewe', 'ewes', 'counting sheep', 'flock of sheep'],
  except: ['black sheep of'],
  outline: [
    // The fleece, open where the face covers it.
    ...CURLS.flatMap(([x, y], i): Piece[] => {
      if (i === 5) return [];
      const [toX, toY] = CURLS[(i + 1) % CURLS.length]!;
      const [alongX, alongY] = [toX - x, toY - y];
      const at = (t: number, out: number): XY => [x + alongX * t + alongY * out, y + alongY * t - alongX * out];
      return [{ line: smooth([at(0, 0), at(0.1, 0.3), at(0.5, 0.52), at(0.9, 0.3), at(1, 0)]), width: 0.04 }];
    }),
    // The dark face, with an ear to each side.
    { fill: smooth([[0.1, 0.62], [0.17, 0.72], [0.28, 0.72], [0.33, 0.6], [0.27, 0.42], [0.18, 0.36], [0.1, 0.42]], true), weight: 0.7 },
    { line: smooth([[0.1, 0.62], [0.17, 0.72], [0.28, 0.72], [0.33, 0.6], [0.27, 0.42], [0.18, 0.36], [0.1, 0.42]], true), width: 0.03 },
    { line: smooth([[0.3, 0.68], [0.42, 0.68], [0.47, 0.58], [0.33, 0.57]]), width: 0.03 },
    // The legs.
    ...[0.45, 0.55, 0.7, 0.8].map((x): Piece => ({ line: [[x, 0.27], [x, 0.05]], width: 0.046 })),
  ],
  motion: { kind: 'bob', seconds: 2.4, y: 0.03 },
};
