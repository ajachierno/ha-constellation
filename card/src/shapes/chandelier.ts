import { disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const flame = (x: number, y: number): XY[] => [[x, y + 0.13], [x + 0.035, y + 0.05], [x, y], [x - 0.035, y + 0.05], [x, y + 0.13]];
const lights: readonly [x: number, y: number][] = [[0.09, 0.42], [0.29, 0.42]];

export const chandelier: Shape = {
  id: 'chandelier',
  label: 'Chandelier',
  family: 'home',
  keywords: ['chandelier', 'chandeliers', 'dining room light', 'dining room lights', 'pendant light', 'pendant lights'],
  outline: [
    { line: [[0.4, 0.97], [0.6, 0.97]], width: 0.045 },
    { line: [[0.5, 0.97], [0.5, 0.72]], width: 0.026 },
    { line: [[0.5, 0.72], [0.56, 0.62], [0.53, 0.46], [0.57, 0.3], [0.5, 0.18], [0.43, 0.3], [0.47, 0.46], [0.44, 0.62], [0.5, 0.72]], width: 0.034 },
    { fill: disc(0.5, 0.1, 0.035) },
    // The arms.
    { arc: [0.27, 0.38, 0.18, 180, 340], ry: 0.18, width: 0.036 },
    { arc: [0.73, 0.38, 0.18, 200, 360], ry: 0.18, width: 0.036 },
    { arc: [0.37, 0.38, 0.08, 180, 330], ry: 0.09, width: 0.03 },
    { arc: [0.63, 0.38, 0.08, 210, 360], ry: 0.09, width: 0.03 },
    ...lights.flatMap(([x, y], i): Piece[] => [
      ...mirrored([[x - 0.055, y - 0.03], [x + 0.055, y - 0.03]], { width: 0.035 }),
      ...mirrored([[x, y - 0.03], [x, y + 0.11]], { width: 0.045 }),
      ...mirrored(flame(x, y + 0.15), { width: 0.026, weight: 1.3, part: `flame${i + 1}` }),
    ]),
  ],
  motion: [
    { kind: 'sway', seconds: 6, degrees: 24 },
    { kind: 'signal', parts: ['flame1', 'flame2'], seconds: 2.4, low: 0.45 },
  ],
};
