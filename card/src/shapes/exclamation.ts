import { disc } from './draw';
import type { Shape, XY } from './shape';

const bar: XY[] = [
  [0.42, 0.34], [0.34, 0.84], [0.36, 0.91], [0.42, 0.95], [0.58, 0.95], [0.64, 0.91], [0.66, 0.84], [0.58, 0.34], [0.42, 0.34],
];

export const exclamation: Shape = {
  id: 'exclamation',
  label: 'Exclamation mark',
  family: 'warning',
  keywords: ['important', 'heads up', 'attention', 'urgent', 'exclamation mark', 'exclamation point'],
  except: ['not important'],
  outline: [
    { line: bar, width: 0.05 },
    { fill: bar, weight: 0.3 },
    { arc: [0.5, 0.14, 0.095, 0, 360], width: 0.05 },
    { fill: disc(0.5, 0.14, 0.095), weight: 0.4 },
  ],
  motion: [
    { kind: 'pulse', seconds: 1.6, amount: 0.07 },
    { kind: 'flash', seconds: 1.6, low: 0.45 },
  ],
};
