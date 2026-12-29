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

/** From the hole in the ground to the tip of the head. */
const SPINE = smooth([[0.27, 0.17], [0.25, 0.4], [0.27, 0.64], [0.4, 0.82], [0.56, 0.74], [0.6, 0.55], [0.7, 0.42], [0.84, 0.48], [0.89, 0.62]]);
/** The point `out` to one side of the spine. */
const beside = (i: number, out: number): XY => {
  const [ax, ay] = SPINE[Math.max(0, i - 1)]!;
  const [bx, by] = SPINE[Math.min(SPINE.length - 1, i + 1)]!;
  const [x, y] = SPINE[i]!;
  const step = out / Math.hypot(bx - ax, by - ay);
  return [x - (by - ay) * step, y + (bx - ax) * step];
};
const HALF = 0.062;

export const worm: Shape = {
  id: 'worm',
  label: 'Worm',
  family: 'home',
  keywords: ['worm', 'worms', 'earthworm', 'earthworms', 'nightcrawler', 'nightcrawlers', 'worm bin'],
  except: ['worm moon', 'can of worms', 'computer worm', 'gets the worm', 'worm hole'],
  outline: [
    // The body, open at the ground and round at the head.
    {
      line: [
        ...SPINE.map((_, i) => beside(i, HALF)),
        ...smooth([beside(SPINE.length - 1, HALF), [0.875, 0.7], [0.93, 0.69], beside(SPINE.length - 1, -HALF)]).slice(1, -1),
        ...SPINE.map((_, i) => beside(i, -HALF)).reverse(),
      ],
      width: 0.036,
      part: 'worm',
    },
    // Its rings.
    ...[5, 9, 13, 17, 21, 25, 29, 38, 42].map((i): Piece => ({ line: [beside(i, HALF), beside(i, -HALF)], width: 0.022, part: 'worm' })),
    { fill: [beside(31, HALF), beside(33, HALF), beside(35, HALF), beside(35, -HALF), beside(33, -HALF), beside(31, -HALF)], part: 'worm' },
    // The ground, heaped up round the hole.
    { line: smooth([[0.02, 0.14], [0.1, 0.15], [0.17, 0.22]]), width: 0.042 },
    { line: smooth([[0.37, 0.22], [0.44, 0.15], [0.6, 0.14], [0.98, 0.14]]), width: 0.042 },
    { fill: disc(0.16, 0.05, 0.02), weight: 1.6 },
    { fill: disc(0.48, 0.05, 0.02), weight: 1.6 },
    { fill: disc(0.78, 0.05, 0.02), weight: 1.6 },
  ],
  motion: { kind: 'shift', part: 'worm', seconds: 3, y: -0.05 },
};
