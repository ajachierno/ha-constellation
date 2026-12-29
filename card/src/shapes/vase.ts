import { around, disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A daisy of five petals. */
const daisy = (x: number, y: number, r: number): Piece[] => [
  { fill: disc(x, y, r * 0.3), weight: 1.4, part: 'flowers' },
  ...[90, 162, 234, 306, 378].map((turn): Piece => {
    const at: XY = around([x, y], r * 0.66, turn);
    return { arc: [...at, r * 0.36, 0, 360], width: 0.022, part: 'flowers' };
  }),
];

export const vase: Shape = {
  id: 'vase',
  label: 'Vase',
  family: 'home',
  keywords: ['vase', 'vases', 'flower vase', 'vase of flowers', 'cut flowers', 'fresh flowers'],
  outline: [
    // The vase: a lip, a narrow neck and a round belly.
    { line: [[0.35, 0.56], [0.65, 0.56]], width: 0.042 },
    ...mirrored([[0.35, 0.56], [0.41, 0.49], [0.41, 0.44], [0.32, 0.37], [0.27, 0.28], [0.28, 0.18], [0.34, 0.09], [0.39, 0.04]], { width: 0.046 }),
    { line: [[0.39, 0.04], [0.61, 0.04]], width: 0.046 },
    { line: [[0.28, 0.31], [0.39, 0.25], [0.5, 0.31], [0.61, 0.25], [0.72, 0.31]], width: 0.026 },
    { line: [[0.5, 0.56], [0.5, 0.72]], width: 0.026, part: 'flowers' },
    ...mirrored([[0.46, 0.56], [0.38, 0.63], [0.29, 0.67]], { width: 0.026, part: 'flowers' }),
    ...daisy(0.5, 0.85, 0.13),
    ...daisy(0.19, 0.73, 0.12),
    ...daisy(0.81, 0.73, 0.12),
  ],
  motion: { kind: 'bob', part: 'flowers', seconds: 3.6, x: 0.012 },
};
