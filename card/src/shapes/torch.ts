import { mirrored } from './draw';
import type { Shape } from './shape';

export const torch: Shape = {
  id: 'torch',
  label: 'Flaming torch',
  family: 'good news',
  keywords: ['flaming torch', 'flaming torches', 'burning torch', 'olympic torch', 'olympic flame', 'torch relay', 'torchbearer', 'torchlight', 'tiki torch', 'tiki torches'],
  outline: [
    // The flame.
    { line: [[0.42, 0.51], [0.32, 0.59], [0.28, 0.7], [0.33, 0.81], [0.38, 0.74], [0.43, 0.87], [0.54, 0.97], [0.55, 0.85], [0.62, 0.77], [0.65, 0.83], [0.71, 0.72], [0.69, 0.6], [0.58, 0.51]], width: 0.044, weight: 1.2, part: 'flame' },
    { line: [[0.47, 0.52], [0.42, 0.6], [0.45, 0.68], [0.51, 0.76], [0.53, 0.68], [0.58, 0.61], [0.53, 0.52]], width: 0.03, part: 'heart' },
    // The bowl and the handle.
    { line: [[0.26, 0.5], [0.74, 0.5], [0.69, 0.4], [0.31, 0.4], [0.26, 0.5]], width: 0.042 },
    ...mirrored([[0.35, 0.4], [0.41, 0.31], [0.46, 0.04], [0.5, 0.04]], { width: 0.042 }),
    { line: [[0.41, 0.31], [0.59, 0.31]], width: 0.03 },
    { line: [[0.43, 0.21], [0.57, 0.25]], width: 0.024 },
    { line: [[0.445, 0.12], [0.555, 0.16]], width: 0.024 },
  ],
  motion: [
    { kind: 'pulse', part: 'flame', centre: [0.5, 0.5], seconds: 1.1, amount: 0.05 },
    { kind: 'pulse', part: 'heart', centre: [0.5, 0.5], seconds: 0.8, amount: 0.16 },
    { kind: 'rock', seconds: 3.4, degrees: 7 },
  ],
};
