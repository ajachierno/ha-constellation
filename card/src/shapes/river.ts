import type { Piece, Shape, XY } from './shape';

/** A point on the river, `t` of the way to the horizon and `across` from -1 to 1 between its banks. */
const water = (t: number, across: number): XY => [
  0.48 + 0.2 * Math.sin(t * Math.PI * 2) * (1 - 0.55 * t) + across * (0.25 * (1 - t) ** 1.3 + 0.022),
  0.04 + 0.64 * t,
];
const bank = (across: number): Piece => ({ line: Array.from({ length: 33 }, (_, i) => water(i / 32, across)), width: 0.046 });
const ripple = (t: number, from: number, to: number): Piece => ({
  line: Array.from({ length: 13 }, (_, i): XY => {
    const [x, y] = water(t, from + ((to - from) * i) / 12);
    return [x, y + 0.014 * Math.sin((i / 12) * Math.PI * 2)];
  }),
  width: 0.026,
  part: 'ripples',
});
const pine = (x: number, y: number, size: number): Piece[] => [
  { line: [[x, y + size], [x - size * 0.36, y + size * 0.25], [x + size * 0.36, y + size * 0.25], [x, y + size]], width: 0.03 },
  { line: [[x, y + size * 0.25], [x, y]], width: 0.034 },
];

/** A river winding down from the hills. */
export const river: Shape = {
  id: 'river',
  label: 'River',
  family: 'travel',
  keywords: ['river', 'rivers', 'riverside', 'riverbed', 'river level', 'mississippi river', 'tributary', 'upstream', 'downstream'],
  except: ['river phoenix', 'upstream server', 'upstream provider'],
  outline: [
    bank(-1),
    bank(1),
    // Hills on the horizon.
    { line: [[0.03, 0.68], [0.17, 0.82], [0.27, 0.74], [0.42, 0.93], [0.6, 0.74], [0.73, 0.86], [0.97, 0.68]], width: 0.04 },
    { line: [[0.03, 0.68], [0.44, 0.68]], width: 0.034 },
    { line: [[0.52, 0.68], [0.97, 0.68]], width: 0.034 },
    ripple(0.1, -0.6, 0.1),
    ripple(0.2, -0.05, 0.6),
    ripple(0.34, -0.5, 0.4),
    ripple(0.52, -0.5, 0.5),
    ...pine(0.17, 0.33, 0.25),
    ...pine(0.86, 0.38, 0.24),
  ],
  motion: { kind: 'bob', part: 'ripples', seconds: 2.8, x: 0.02, y: -0.015 },
};
