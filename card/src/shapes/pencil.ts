import type { Shape, XY } from './shape';

const HALF = Math.SQRT1_2;
/** A place on the pencil: `up` from its point towards the upper right, and `side` across it. */
const at = (up: number, side: number): XY => [0.13 + (up + side) * HALF, 0.13 + (up - side) * HALF];
const WIDE = 0.105;

export const pencil: Shape = {
  id: 'pencil',
  label: 'Pencil',
  family: 'tools',
  keywords: ['pencil', 'pencils', 'pen and paper', 'handwriting', 'homework', 'sketch', 'write down', 'wrote down'],
  except: ['pencil in', 'pencil it in', 'pencil you in', 'pencil that in'],
  outline: [
    { line: [at(0.23, -WIDE), at(1.05, -WIDE), at(1.05, WIDE), at(0.23, WIDE)], width: 0.044, weight: 1.2, part: 'pencil' },
    // The sharpened end and its lead.
    { line: [at(0.23, -WIDE), at(0, 0), at(0.23, WIDE)], width: 0.044, part: 'pencil' },
    { line: [at(0.23, -WIDE), at(0.27, -WIDE / 2), at(0.23, 0), at(0.27, WIDE / 2), at(0.23, WIDE)], width: 0.026, part: 'pencil' },
    { fill: [at(0, 0), at(0.085, -0.036), at(0.085, 0.036)], weight: 3, part: 'pencil' },
    // The edges, the metal band and the rubber.
    { line: [at(0.27, -WIDE / 3), at(0.83, -WIDE / 3)], width: 0.02, part: 'pencil' },
    { line: [at(0.27, WIDE / 3), at(0.83, WIDE / 3)], width: 0.02, part: 'pencil' },
    { line: [at(0.83, -WIDE), at(0.83, WIDE)], width: 0.028, part: 'pencil' },
    { line: [at(0.91, -WIDE), at(0.91, WIDE)], width: 0.028, part: 'pencil' },
    // What it has written.
    { line: [[0.13, 0.07], [0.94, 0.07]], width: 0.034 },
  ],
  motion: { kind: 'bob', part: 'pencil', seconds: 1.4, x: 0.03 },
};
