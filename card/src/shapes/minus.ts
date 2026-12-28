import type { Shape, XY } from './shape';

const edge: XY[] = [[0.06, 0.38], [0.94, 0.38], [0.94, 0.62], [0.06, 0.62], [0.06, 0.38]];

export const minus: Shape = {
  id: 'minus',
  label: 'Minus sign',
  family: 'data',
  keywords: ['minus', 'minus sign', 'subtract', 'subtracted', 'deducted', 'taken off'],
  except: ['plus or minus'],
  outline: [
    { line: edge, width: 0.05 },
    { fill: edge, weight: 0.12 },
  ],
  motion: { kind: 'pulse', seconds: 2.2, amount: 0.07 },
};
