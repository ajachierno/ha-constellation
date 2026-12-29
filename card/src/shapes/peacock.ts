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

/** The tail feathers, spread in a fan, each with an eye at its tip. */
const FEATHERS = Array.from({ length: 9 }, (_, i): XY => {
  const angle = ((-8 + i * 24.5) * Math.PI) / 180;
  return [Math.cos(angle), Math.sin(angle)];
});

export const peacock: Shape = {
  id: 'peacock',
  label: 'Peacock',
  family: 'home',
  keywords: ['peacock', 'peacocks', 'peahen', 'peafowl', 'peacock feather', 'peacock feathers'],
  except: ['on peacock', 'peacock tv', 'peacock app', 'peacock premium'],
  outline: [
    ...FEATHERS.flatMap(([x, y]): Piece[] => [
      { line: [[0.5 + 0.17 * x, 0.32 + 0.26 * y], [0.5 + 0.35 * x, 0.32 + 0.51 * y]], width: 0.022, part: 'fan' },
      { arc: [0.5 + 0.42 * x, 0.32 + 0.59 * y, 0.065, 0, 360], width: 0.028, part: 'fan' },
      { fill: disc(0.5 + 0.42 * x, 0.32 + 0.59 * y, 0.022), weight: 1.8, part: 'fan' },
    ]),
    { arc: [0.5, 0.5, 0.06, -60, 240], width: 0.036 },
    { line: smooth([[0.47, 0.45], [0.46, 0.36], [0.38, 0.24], [0.42, 0.12], [0.5, 0.09], [0.58, 0.12], [0.62, 0.24], [0.54, 0.36], [0.53, 0.45]]), width: 0.042 },
    { line: [[0.44, 0.1], [0.44, 0.02], [0.38, 0.02]], width: 0.026 },
    { line: [[0.56, 0.1], [0.56, 0.02], [0.62, 0.02]], width: 0.026 },
    { fill: [[0.475, 0.5], [0.525, 0.5], [0.5, 0.45]], weight: 2.4 },
  ],
  motion: { kind: 'pulse', part: 'fan', centre: [0.5, 0.32], seconds: 3, amount: 0.04 },
};
