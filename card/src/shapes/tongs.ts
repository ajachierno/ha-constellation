import type { Shape, XY } from './shape';

const arm: XY[] = [[0.46, 0.9], [0.36, 0.72], [0.25, 0.46], [0.21, 0.28], [0.2, 0.19]];
const inner: XY[] = [[0.49, 0.8], [0.43, 0.66], [0.34, 0.44], [0.3, 0.27]];
const tip: XY[] = [[0.2, 0.19], [0.19, 0.1], [0.24, 0.04], [0.3, 0.05], [0.32, 0.1], [0.37, 0.11], [0.38, 0.17], [0.35, 0.21], [0.35, 0.26], [0.3, 0.27]];
const flip = (line: readonly XY[]) => line.map(([x, y]): XY => [1 - x, y]);

export const tongs: Shape = {
  id: 'tongs',
  label: 'Tongs',
  family: 'home',
  keywords: ['tongs', 'kitchen tongs', 'salad tongs', 'grill tongs', 'barbecue tongs', 'pair of tongs'],
  outline: [
    { arc: [0.5, 0.92, 0.055, 0, 360], width: 0.036 },
    ...[arm, inner, tip].map((line) => ({ line, width: 0.04, part: 'left' })),
    ...[arm, inner, tip].map((line) => ({ line: flip(line), width: 0.04, part: 'right' })),
  ],
  motion: [
    { kind: 'shift', part: 'left', seconds: 1.8, x: 0.045 },
    { kind: 'shift', part: 'right', seconds: 1.8, x: -0.045 },
  ],
};
