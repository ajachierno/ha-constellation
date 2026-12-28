import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const TIP: XY = [0.5, 0.05];
const pepperoni = ([[0.39, 0.6, 0.08], [0.62, 0.55, 0.08], [0.49, 0.33, 0.07]] as const).map(
  ([x, y, radius]): Piece => ({ arc: [x, y, radius, 0, 360], width: 0.028 }),
);

export const pizza: Shape = {
  id: 'pizza',
  label: 'Pizza',
  family: 'home',
  keywords: ['pizza', 'pizzas', 'pizza night', 'pepperoni'],
  outline: [
    // The slice, point down, and the crust over it.
    { line: [around(TIP, 0.73, 119), TIP, around(TIP, 0.73, 61)], width: 0.042 },
    { arc: [...TIP, 0.73, 61, 119], width: 0.035 },
    { arc: [...TIP, 0.875, 62, 118], width: 0.045 },
    { arc: [...around(TIP, 0.802, 118.5), 0.073, 118, 298], width: 0.042 },
    { arc: [...around(TIP, 0.802, 61.5), 0.073, 62, -118], width: 0.042 },
    ...pepperoni,
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 10 },
};
