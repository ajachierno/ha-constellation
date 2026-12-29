import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.32];
const spokes = [0, 30, 60, 90, 120, 150].map((turn): Piece => ({
  line: [around(HUB, 0.26, turn), around(HUB, 0.26, turn + 180)],
  width: 0.012,
  weight: 0.7,
  part: 'wheel',
}));

export const unicycle: Shape = {
  id: 'unicycle',
  label: 'Unicycle',
  family: 'good news',
  keywords: ['unicycle', 'unicycles', 'unicycling', 'unicyclist', 'one wheeled bike'],
  outline: [
    { arc: [...HUB, 0.29, 0, 360], width: 0.045 },
    ...spokes,
    // The fork and the post.
    { line: [[0.46, 0.32], [0.46, 0.67], [0.54, 0.67], [0.54, 0.32]], width: 0.03 },
    { line: [[0.5, 0.68], [0.5, 0.86]], width: 0.045 },
    // The saddle.
    { line: [[0.3, 0.97], [0.36, 0.9], [0.5, 0.87], [0.64, 0.9], [0.7, 0.97], [0.58, 0.94], [0.42, 0.94], [0.3, 0.97]], width: 0.035, weight: 1.3 },
    // The cranks and pedals.
    { line: [[0.35, 0.21], [0.65, 0.43]], width: 0.036, weight: 1.4, part: 'wheel' },
    { line: [[0.28, 0.21], [0.42, 0.21]], width: 0.045, weight: 1.4, part: 'wheel' },
    { line: [[0.58, 0.43], [0.72, 0.43]], width: 0.045, weight: 1.4, part: 'wheel' },
  ],
  motion: [
    { kind: 'hands', pivot: HUB, turns: { wheel: 3.2 } },
    { kind: 'rock', seconds: 2.8, degrees: 7 },
  ],
};
