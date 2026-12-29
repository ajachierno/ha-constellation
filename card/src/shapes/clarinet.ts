import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = -52;
/** A place on the clarinet: `along` it from the mouthpiece, and `side` to the upper right of its middle. */
const at = (along: number, side: number): XY => around(around([0.17, 0.95], along, TILT), side, TILT + 90);
const HALF = 0.045;
const ring = (along: number): Piece => ({ line: [at(along, 0.065), at(along, -0.065)], width: 0.038 });

export const clarinet: Shape = {
  id: 'clarinet',
  label: 'Clarinet',
  family: 'media',
  keywords: ['clarinet', 'clarinets', 'clarinetist', 'clarinettist', 'oboe', 'oboes', 'bassoon', 'woodwind', 'woodwinds'],
  outline: [
    // The mouthpiece, cut to a beak.
    { line: [at(0.16, HALF), at(0, 0.03), at(0, 0.005), at(0.16, -HALF)], width: 0.034 },
    ring(0.17),
    ring(0.26),
    // The two sides, which open out into the bell.
    { line: [at(0.17, HALF), at(0.88, HALF), at(0.97, 0.065), at(1.07, 0.125)], width: 0.036 },
    { line: [at(0.17, -HALF), at(0.88, -HALF), at(0.97, -0.065), at(1.07, -0.125)], width: 0.036 },
    { line: [at(1.07, 0.125), at(1.09, 0), at(1.07, -0.125)], width: 0.036 },
    ring(0.57),
    ring(0.88),
    // The finger holes, then the keys on their rods.
    ...[0.33, 0.41, 0.49, 0.64, 0.72, 0.8].map((along): Piece => ({ fill: disc(...at(along, 0), 0.021), weight: 1.8 })),
    { line: [at(0.31, HALF), at(0.33, 0.115), at(0.5, 0.115)], width: 0.028 },
    { line: [at(0.63, HALF), at(0.65, 0.115), at(0.82, 0.115)], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 8 },
};
