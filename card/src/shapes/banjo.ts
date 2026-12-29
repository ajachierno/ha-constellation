import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = 128;
const DRUM: XY = [0.67, 0.29];
/** A place on the banjo: `up` the neck from the middle of the drum, and `side` to the lower left of the strings. */
const at = (up: number, side: number): XY => around(around(DRUM, up, TILT), side, TILT + 90);

export const banjo: Shape = {
  id: 'banjo',
  label: 'Banjo',
  family: 'media',
  keywords: ['banjo', 'banjos', 'banjo player', 'banjo music', 'bluegrass', 'bluegrass music', 'mandolin'],
  outline: [
    // The round drum in its rim, with the brackets that hold the skin tight.
    { arc: [...DRUM, 0.25, 0, 360], width: 0.042 },
    { arc: [...DRUM, 0.19, 0, 360], width: 0.026 },
    ...Array.from({ length: 11 }, (_, i): Piece => {
      const turn = TILT + (i + 1) * 30;
      return { line: [around(DRUM, 0.19, turn), around(DRUM, 0.25, turn)], width: 0.026 };
    }),
    // The bridge.
    { line: [at(-0.07, -0.07), at(-0.07, 0.07)], width: 0.036 },
    // The long thin neck, and the peg part of the way up it.
    { line: [at(0.25, -0.03), at(0.64, -0.03)], width: 0.028 },
    { line: [at(0.25, 0.03), at(0.64, 0.03)], width: 0.028 },
    { line: [at(0.44, 0.03), at(0.44, 0.09)], width: 0.036 },
    // The head and its pegs.
    { line: [at(0.64, -0.03), at(0.67, -0.055), at(0.79, -0.045), at(0.79, 0.045), at(0.67, 0.055), at(0.64, 0.03), at(0.64, -0.03)], width: 0.03 },
    ...[0.69, 0.755].flatMap((up): Piece[] => [
      { line: [at(up, -0.055), at(up, -0.1)], width: 0.03 },
      { line: [at(up, 0.055), at(up, 0.1)], width: 0.03 },
    ]),
    { line: [at(-0.17, 0), at(0.64, 0)], width: 0.016 },
  ],
  motion: { kind: 'rock', seconds: 1.8, degrees: 7 },
};
