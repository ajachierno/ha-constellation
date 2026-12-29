import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const spots: XY[] = [[0.33, 0.52], [0.5, 0.5], [0.67, 0.52], [0.41, 0.36], [0.59, 0.36], [0.5, 0.21]];
const seeds = spots.map(([x, y]): Piece => ({ line: [[x, y + 0.025], [x, y - 0.025]], width: 0.03 }));

export const strawberry: Shape = {
  id: 'strawberry',
  label: 'Strawberry',
  family: 'home',
  keywords: ['strawberries', 'strawberry', 'fresh strawberries', 'strawberry shortcake', 'strawberry patch', 'strawberry picking', 'strawberry plants', 'a strawberry', 'the strawberries', 'some strawberries'],
  outline: [
    ...mirrored(
      [[0.7, 0.75], [0.8, 0.73], [0.87, 0.66], [0.89, 0.56], [0.86, 0.43], [0.79, 0.3], [0.69, 0.17], [0.59, 0.07], [0.5, 0.04]],
      { width: 0.045 },
    ),
    // The leaves lie over the top like a collar.
    { line: [[0.18, 0.79], [0.35, 0.86], [0.5, 0.84], [0.65, 0.86], [0.82, 0.79], [0.68, 0.74], [0.62, 0.62], [0.5, 0.72], [0.38, 0.62], [0.32, 0.74], [0.18, 0.79]], width: 0.036 },
    { line: [[0.5, 0.84], [0.52, 0.91], [0.59, 0.97]], width: 0.036 },
    ...seeds,
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 11 },
};
