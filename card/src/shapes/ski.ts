import type { Piece, Shape, XY } from './shape';

const LEAN = (27 * Math.PI) / 180;
const HALF = 0.045;
/** A place on a ski that leans to the right (1) or to the left (-1): `up` from where they cross, and `side` of its middle. */
const on = (lean: 1 | -1, up: number, side: number): XY => [
  0.5 + lean * (up * Math.sin(LEAN) + side * Math.cos(LEAN)),
  0.48 + up * Math.cos(LEAN) - side * Math.sin(LEAN),
];
/** The upper end, which tapers to a tip, and the square lower end. Each starts at `from`, cut at a slant by `slant`. */
const upper = (lean: 1 | -1, from: number, slant = 0): XY[] =>
  ([[from + slant, -HALF], [0.4, -HALF], [0.47, -0.034], [0.54, 0], [0.47, 0.034], [0.4, HALF], [from - slant, HALF]] as const).map(([up, side]) => on(lean, up, side));
const lower = (lean: 1 | -1, from: number, slant = 0): XY[] =>
  ([[from + slant, -HALF], [-0.47, -HALF], [-0.47, HALF], [from - slant, HALF]] as const).map(([up, side]) => on(lean, up, side));

const pole = (x: number): Piece[] => [
  { line: [[x, 0.06], [x, 0.8]], width: 0.026 },
  { line: [[x, 0.8], [x, 0.93]], width: 0.055, weight: 1.4 },
  { line: [[x - 0.065, 0.17], [x + 0.065, 0.17]], width: 0.03 },
];

export const ski: Shape = {
  id: 'ski',
  label: 'Skis and poles',
  family: 'good news',
  keywords: ['ski', 'skis', 'skiing', 'skier', 'skiers', 'ski resort', 'ski season', 'ski slope', 'ski slopes', 'ski lift', 'snowboard', 'snowboarding'],
  outline: [
    { line: [...upper(1, 0), ...lower(1, 0).reverse(), on(1, 0, -HALF)], width: 0.036 },
    // The other one passes behind it.
    { line: upper(-1, 0.085, 0.033), width: 0.036 },
    { line: lower(-1, -0.085, 0.033), width: 0.036 },
    ...pole(0.09),
    ...pole(0.91),
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 8 },
};
