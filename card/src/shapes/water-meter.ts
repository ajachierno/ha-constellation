import { mirrored, rounded } from './draw';
import type { Piece, Shape } from './shape';

export const waterMeter: Shape = {
  id: 'water-meter',
  label: 'Water meter',
  family: 'data',
  keywords: ['water meter', 'water meters', 'water usage', 'water use', 'water consumption', 'water flow', 'gallons of water', 'gallons used', 'gallons today', 'flow rate'],
  outline: [
    // The round face, over the pipe it is set in.
    { arc: [0.5, 0.57, 0.36, 0, 360], width: 0.048 },
    ...mirrored([[0.23, 0.33], [0.14, 0.33]], { width: 0.042 }),
    ...mirrored([[0.36, 0.11], [0.14, 0.11]], { width: 0.042 }),
    { line: [[0.36, 0.24], [0.36, 0.11], [0.64, 0.11], [0.64, 0.24]], width: 0.042 },
    ...mirrored([[0.12, 0.04], [0.12, 0.4], [0.02, 0.4], [0.02, 0.04], [0.12, 0.04]], { width: 0.04 }),
    // The count.
    { line: rounded(0.26, 0.63, 0.74, 0.78, 0.02), width: 0.032 },
    ...[0.38, 0.5, 0.62].map((x): Piece => ({ line: [[x, 0.63], [x, 0.78]], width: 0.022 })),
    // A drop, for what it counts.
    { line: [[0.5, 0.57], [0.43, 0.45], [0.415, 0.39], [0.44, 0.33], [0.5, 0.305], [0.56, 0.33], [0.585, 0.39], [0.57, 0.45], [0.5, 0.57]], width: 0.034, weight: 1.3, part: 'drop' },
  ],
  motion: { kind: 'pulse', part: 'drop', centre: [0.5, 0.42], seconds: 1.8, amount: 0.14 },
};
