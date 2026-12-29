import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const centres = [0.17, 0.38, 0.59, 0.8].map((x): XY => [x, 0.12]);
const wheels = centres.flatMap((centre, i): Piece[] => [
  { arc: [...centre, 0.085, 0, 360], width: 0.036 },
  ...[0, 90].map((turn): Piece => ({ line: [around(centre, 0.055, turn), around(centre, 0.055, turn + 180)], width: 0.016, part: `wheel${i}` })),
]);

export const rollerblade: Shape = {
  id: 'rollerblade',
  label: 'Inline skates',
  family: 'good news',
  keywords: ['rollerblade', 'rollerblades', 'inline skating'],
  outline: [
    // The boot.
    {
      line: [
        [0.2, 0.96], [0.55, 0.96], [0.56, 0.66], [0.63, 0.58], [0.8, 0.52], [0.89, 0.44], [0.9, 0.33],
        [0.14, 0.33], [0.14, 0.46], [0.2, 0.6], [0.2, 0.96],
      ],
      width: 0.045,
    },
    // The straps.
    { line: [[0.2, 0.83], [0.6, 0.83]], width: 0.032 },
    { line: [[0.21, 0.6], [0.6, 0.67]], width: 0.032 },
    { line: [[0.52, 0.45], [0.62, 0.57]], width: 0.026 },
    // The frame that holds the wheels.
    { line: [[0.18, 0.32], [0.22, 0.23], [0.76, 0.23], [0.84, 0.32]], width: 0.035 },
    ...wheels,
  ],
  motion: [
    {
      kind: 'hands',
      pivot: [0.5, 0.12],
      turns: Object.fromEntries(centres.map((_, i) => [`wheel${i}`, 1.8])),
      pivots: Object.fromEntries(centres.map((centre, i) => [`wheel${i}`, centre])),
    },
    { kind: 'bob', seconds: 3, x: 0.03 },
  ],
};
