import type { Piece, Shape, XY } from './shape';

const FORK: XY = [0.5, 0.48];
const curve = (a: XY, b: XY, c: XY, d: XY): XY[] =>
  Array.from({ length: 13 }, (_, i): XY => {
    const [t, u] = [i / 12, 1 - i / 12];
    const mix = (k: 0 | 1) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
    return [mix(0), mix(1)];
  });
/** A leaf from the fork to `tip`, round by one side and back by the other, with its midrib. */
const leaf = (tip: XY, out: readonly [XY, XY], back: readonly [XY, XY], rib: XY): Piece[] => [
  { line: [...curve(FORK, ...out, tip), ...curve(tip, ...back, FORK).slice(1)], width: 0.044, part: 'leaves' },
  { line: [FORK, rib], width: 0.026, part: 'leaves' },
];

export const seedling: Shape = {
  id: 'seedling',
  label: 'Seedling',
  family: 'home',
  keywords: ['seedling', 'seedlings', 'plants', 'houseplant', 'houseplants', 'garden', 'gardening', 'sprout', 'soil moisture', 'seeds'],
  weak: ['plant', 'soil'],
  outline: [
    ...leaf([0.95, 0.93], [[0.48, 0.78], [0.74, 0.87]], [[0.92, 0.6], [0.82, 0.46]], [0.76, 0.74]),
    ...leaf([0.06, 0.8], [[0.5, 0.7], [0.26, 0.77]], [[0.1, 0.52], [0.2, 0.42]], [0.26, 0.65]),
    { line: [FORK, [0.5, 0.16]], width: 0.046 },
    // The soil it comes out of.
    { arc: [0.5, 0.05, 0.36, 0, 180], ry: 0.13, width: 0.042 },
    { line: [[0.08, 0.05], [0.92, 0.05]], width: 0.042 },
  ],
  motion: { kind: 'pulse', part: 'leaves', centre: FORK, seconds: 3, amount: 0.07 },
};
