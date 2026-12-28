import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const eye: XY[] = [[0.25, 0.45], [0.43, 0.45], [0.34, 0.61], [0.25, 0.45]];
const grin: XY[] = [
  [0.23, 0.35], [0.34, 0.29], [0.38, 0.34], [0.44, 0.27], [0.56, 0.27], [0.62, 0.34], [0.66, 0.29], [0.77, 0.35],
  [0.7, 0.2], [0.59, 0.15], [0.54, 0.2], [0.46, 0.2], [0.41, 0.15], [0.31, 0.2], [0.23, 0.35],
];

export const pumpkin: Shape = {
  id: 'pumpkin',
  label: 'Pumpkin',
  family: 'home',
  keywords: ['pumpkin', 'pumpkins', 'halloween', "jack-o'-lantern", 'trick or treat', 'trick or treaters', 'pumpkin spice'],
  outline: [
    { arc: [0.5, 0.41, 0.47, 0, 360], ry: 0.36, width: 0.05 },
    // The ribs, to either side of the face.
    ...([[112, 248], [-68, 68]] as const).map(([from, to]): Piece => ({ arc: [0.5, 0.41, 0.36, from, to], ry: 0.35, width: 0.026 })),
    { line: [[0.44, 0.78], [0.43, 0.88], [0.36, 0.96], [0.48, 0.97], [0.55, 0.88], [0.56, 0.78]], width: 0.036 },
    ...mirrored(eye, { width: 0.025, part: 'face' }),
    { fill: eye, weight: 0.8, part: 'face' },
    { fill: eye.map(([x, y]): XY => [1 - x, y]), weight: 0.8, part: 'face' },
    { line: grin, width: 0.022, part: 'face' },
    { fill: grin, weight: 0.6, part: 'face' },
  ],
  // The candle inside.
  motion: [
    { kind: 'signal', parts: ['face'], seconds: 1.7, low: 0.4 },
    { kind: 'rock', seconds: 3.6, degrees: 6 },
  ],
};
