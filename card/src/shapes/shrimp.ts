import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.53, 0.47];
const RINGS = 6;
/** A point on the curled body, from the head (0) to the tail (1); `out` is 1 on the back and -1 on the belly. */
const at = (k: number, out: number, more = 0) => around(MIDDLE, 0.28 + out * (0.13 - 0.085 * k) + more, 125 - 245 * k);
const back = Array.from({ length: RINGS * 6 + 1 }, (_, i) => at(i / (RINGS * 6), 1, 0.02 * Math.abs(Math.sin((i / 6) * Math.PI))));
const belly = Array.from({ length: 31 }, (_, i) => at(i / 30, -1));
const rings = Array.from({ length: RINGS }, (_, i): Piece => ({ line: [at((i + 1) / RINGS, 1), at((i + 1) / RINGS - 0.02, 0), at((i + 1) / RINGS, -1)], width: 0.03 }));
const legs = [0.2, 0.32, 0.44, 0.56].map((k): Piece => ({ line: [at(k, -1), at(k + 0.05, -1, -0.075)], width: 0.026 }));

export const shrimp: Shape = {
  id: 'shrimp',
  label: 'Shrimp',
  family: 'home',
  keywords: ['shrimp', 'shrimps', 'prawn', 'prawns', 'shrimp cocktail', 'scampi', 'shellfish'],
  outline: [
    { line: back, width: 0.042 },
    { line: belly, width: 0.036 },
    ...rings,
    ...legs,
    // The head, its eye and the feelers.
    { line: [at(0, 1), [0.2, 0.75], [0.08, 0.62], [0.2, 0.6], at(0, -1)], width: 0.04 },
    { fill: disc(0.25, 0.69, 0.022) },
    { line: [[0.1, 0.63], [0.05, 0.5], [0.06, 0.36], [0.11, 0.24]], width: 0.024 },
    { line: [[0.16, 0.6], [0.14, 0.5], [0.17, 0.4]], width: 0.024 },
    // The tail fan.
    { line: [at(1, 0), [0.26, 0.29], [0.13, 0.24], [0.2, 0.15], at(1, 0)], width: 0.034 },
    { line: [at(1, 0), [0.25, 0.13], [0.2, 0.04], [0.33, 0.06], at(1, 0)], width: 0.034 },
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 11 },
};
