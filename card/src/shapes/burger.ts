import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const seeds = ([[0.32, 0.72], [0.46, 0.8], [0.56, 0.69], [0.69, 0.75]] as const).map(
  ([x, y]): Piece => ({ line: [[x - 0.02, y - 0.012], [x + 0.02, y + 0.012]], width: 0.026, weight: 1.4, part: 'top' }),
);
const lettuce = Array.from({ length: 41 }, (_, i): XY => [0.08 + i * 0.021, 0.485 + 0.028 * Math.cos((i / 40) * Math.PI * 10)]);

export const burger: Shape = {
  id: 'burger',
  label: 'Burger',
  family: 'home',
  keywords: ['burger', 'burgers', 'hamburger', 'hamburgers', 'cheeseburger', 'cheeseburgers'],
  outline: [
    { arc: [0.5, 0.58, 0.41, 0, 180], ry: 0.33, width: 0.045, part: 'top' },
    { line: [[0.09, 0.58], [0.91, 0.58]], width: 0.04, part: 'top' },
    ...seeds,
    { line: lettuce, width: 0.03 },
    { line: rounded(0.08, 0.29, 0.92, 0.41, 0.055), width: 0.04 },
    { line: [[0.1, 0.22], [0.9, 0.22], [0.89, 0.15], [0.85, 0.1], [0.78, 0.07], [0.22, 0.07], [0.15, 0.1], [0.11, 0.15], [0.1, 0.22]], width: 0.042 },
  ],
  // The top of the bun lifts off and settles again.
  motion: { kind: 'shift', part: 'top', seconds: 3, y: 0.06 },
};
