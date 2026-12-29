import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = 30;
/** A place on the flute: `along` the tube from its closed end, and `side` above its middle. */
const at = (along: number, side: number): XY => around(around([0.07, 0.17], along, TILT), side, TILT + 90);
const HALF = 0.045;

/** A small quaver with its head at x and y. */
const quaver = (x: number, y: number, part: string): Piece[] => [
  { fill: disc(x, y, 0.045), weight: 1.4, part },
  { line: [[x + 0.04, y], [x + 0.04, y + 0.2], [x + 0.12, y + 0.13]], width: 0.028, part },
];

export const flute: Shape = {
  id: 'flute',
  label: 'Flute',
  family: 'media',
  keywords: ['flute', 'flutes', 'flutist', 'flautist', 'flute lesson', 'flute lessons', 'piccolo'],
  except: ['champagne flute', 'champagne flutes'],
  outline: [
    { line: [at(0, HALF), at(0.99, HALF), at(0.99, -HALF), at(0, -HALF), at(0, HALF)], width: 0.036 },
    // The joints.
    { line: [at(0.07, HALF), at(0.07, -HALF)], width: 0.028 },
    { line: [at(0.34, HALF), at(0.34, -HALF)], width: 0.028 },
    { line: [at(0.84, HALF), at(0.84, -HALF)], width: 0.028 },
    // The lip plate.
    { line: [at(0.12, HALF), at(0.15, 0.085), at(0.26, 0.085), at(0.29, HALF)], width: 0.034 },
    { fill: disc(...at(0.205, 0.03), 0.026), weight: 1.8 },
    // The keys stand on the tube.
    ...[0.42, 0.51, 0.6, 0.69, 0.78].map((along): Piece => ({ arc: [...at(along, 0.055), 0.034, 0, 360], width: 0.026 })),
    ...quaver(0.17, 0.52, 'low'),
    ...quaver(0.42, 0.7, 'high'),
  ],
  motion: [
    { kind: 'bob', part: 'low', seconds: 1.8, y: 0.04 },
    { kind: 'bob', part: 'high', seconds: 2.4, y: 0.04 },
  ],
};
