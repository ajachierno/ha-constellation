import { around } from './draw';
import type { Shape, XY } from './shape';

const drop: XY[] = [[0.5, 0.58], ...[30, 0, -30, -60, -90, -120, -150, 180, 150].map((turn) => around([0.5, 0.4], 0.09, turn))];

export const oilBarrel: Shape = {
  id: 'oil-barrel',
  label: 'Oil barrel',
  family: 'money',
  keywords: ['oil barrel', 'oil barrels', 'barrel of oil', 'barrels of oil', 'crude oil', 'oil price', 'oil prices', 'price of oil', 'opec', 'petroleum'],
  weak: ['barrel', 'barrels', 'crude'],
  outline: [
    { arc: [0.5, 0.85, 0.33, 0, 360], ry: 0.1, width: 0.042 },
    { line: [[0.17, 0.85], [0.17, 0.15]], width: 0.045 },
    { line: [[0.83, 0.85], [0.83, 0.15]], width: 0.045 },
    { arc: [0.5, 0.15, 0.33, 180, 360], ry: 0.1, width: 0.045 },
    // The two ribs, and the cap in the lid.
    { arc: [0.5, 0.71, 0.33, 180, 360], ry: 0.1, width: 0.03 },
    { arc: [0.5, 0.34, 0.33, 180, 360], ry: 0.1, width: 0.03 },
    { arc: [0.64, 0.86, 0.05, 0, 360], ry: 0.022, width: 0.022 },
    { fill: drop, weight: 0.9 },
    { line: [...drop, drop[0]!], width: 0.022 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 30 },
  depth: 0.16,
};
