import type { Shape, XY } from './shape';

const edge: XY[] = [
  [0.38, 0.06], [0.62, 0.06], [0.62, 0.38], [0.94, 0.38], [0.94, 0.62], [0.62, 0.62], [0.62, 0.94],
  [0.38, 0.94], [0.38, 0.62], [0.06, 0.62], [0.06, 0.38], [0.38, 0.38], [0.38, 0.06],
];

export const plus: Shape = {
  id: 'plus',
  label: 'Plus sign',
  family: 'data',
  keywords: ['added', 'plus sign', 'add another', 'in addition'],
  // "Plus" by itself joins two halves of any sentence.
  weak: ['plus', 'add', 'extra'],
  except: ['added up', 'added bonus'],
  outline: [
    { line: edge, width: 0.05 },
    { fill: edge, weight: 0.12 },
  ],
  motion: { kind: 'pulse', seconds: 2.2, amount: 0.07 },
};
