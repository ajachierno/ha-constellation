import { rounded } from './draw';
import type { Shape } from './shape';

export const camera: Shape = {
  id: 'camera',
  label: 'Camera',
  family: 'home',
  keywords: ['camera', 'cameras'],
  weak: ['motion', 'footage'],
  outline: [
    { line: rounded(0.02, 0.16, 0.98, 0.72, 0.06), width: 0.04 },
    { line: [[0.32, 0.72], [0.39, 0.85], [0.61, 0.85], [0.68, 0.72]], width: 0.04 },
    { arc: [0.5, 0.44, 0.2, 0, 360], width: 0.04, part: 'lens' },
    { arc: [0.5, 0.44, 0.1, 0, 360], width: 0.035, part: 'lens' },
    { line: [[0.8, 0.62], [0.88, 0.62]], width: 0.04, weight: 1.4 },
  ],
  motion: { kind: 'pulse', part: 'lens', centre: [0.5, 0.44], seconds: 2, amount: 0.1 },
};
