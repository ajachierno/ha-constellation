import { mirrored } from './draw';
import type { Shape } from './shape';

export const castle: Shape = {
  id: 'castle',
  label: 'Castle',
  family: 'travel',
  keywords: ['castle', 'castles', 'fortress', 'kingdom', 'medieval', 'palace'],
  outline: [
    // Two towers with battlements, and the wall between.
    ...mirrored(
      [[0.08, 0.05], [0.08, 0.56], [0.03, 0.62], [0.03, 0.76], [0.1, 0.76], [0.1, 0.69], [0.16, 0.69], [0.16, 0.76], [0.23, 0.76], [0.23, 0.69], [0.29, 0.69], [0.29, 0.76], [0.36, 0.76], [0.36, 0.62], [0.31, 0.56], [0.31, 0.05]],
      { width: 0.036 },
    ),
    { line: [[0.36, 0.52], [0.41, 0.52], [0.41, 0.45], [0.47, 0.45], [0.47, 0.52], [0.53, 0.52], [0.53, 0.45], [0.59, 0.45], [0.59, 0.52], [0.64, 0.52]], width: 0.034 },
    { line: [[0.05, 0.05], [0.95, 0.05]], width: 0.04 },
    { line: [[0.41, 0.05], [0.41, 0.22]], width: 0.034 },
    { arc: [0.5, 0.22, 0.09, 0, 180], width: 0.034 },
    { line: [[0.59, 0.22], [0.59, 0.05]], width: 0.034 },
    ...mirrored([[0.195, 0.36], [0.195, 0.48]], { width: 0.045, weight: 1.3 }),
    ...mirrored([[0.195, 0.69], [0.195, 0.96]], { width: 0.024 }),
    { line: [[0.195, 0.96], [0.36, 0.905], [0.195, 0.85]], width: 0.026, weight: 1.2, part: 'flag1' },
    { line: [[0.805, 0.96], [0.97, 0.905], [0.805, 0.85]], width: 0.026, weight: 1.2, part: 'flag2' },
  ],
  motion: [
    { kind: 'pulse', part: 'flag1', centre: [0.195, 0.905], seconds: 1.3, amount: 0.14 },
    { kind: 'pulse', part: 'flag2', centre: [0.805, 0.905], seconds: 1.5, amount: 0.14 },
    { kind: 'sway', seconds: 7, degrees: 22 },
  ],
};
