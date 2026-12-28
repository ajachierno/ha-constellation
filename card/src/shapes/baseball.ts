import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const seam = (centre: XY, middle: number, up: 1 | -1): Piece[] => [
  { arc: [...centre, 0.42, middle - 48, middle + 48], width: 0.028 },
  // Stitches, each a small V across the seam.
  ...[-34, -20.4, -6.8, 6.8, 20.4, 34].map((turn): Piece => ({
    line: [around(centre, 0.365, middle + turn + 7 * up), around(centre, 0.42, middle + turn), around(centre, 0.475, middle + turn + 7 * up)],
    width: 0.02,
  })),
];

export const baseball: Shape = {
  id: 'baseball',
  label: 'Baseball',
  family: 'good news',
  keywords: ['baseball', 'baseball game', 'softball', 'home run', 'world series', 'little league', 'mlb'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], width: 0.045 },
    ...seam([-0.1, 0.5], 0, 1),
    ...seam([1.1, 0.5], 180, -1),
  ],
  motion: { kind: 'hands', pivot: [0.5, 0.5], turns: { '': 6 } },
};
