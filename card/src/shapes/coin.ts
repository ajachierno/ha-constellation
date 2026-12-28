import type { Shape } from './shape';

export const coin: Shape = {
  id: 'coin',
  label: 'Coin',
  family: 'money',
  keywords: ['coin', 'coins', 'cash', 'money', 'dollar', 'dollars'],
  weak: ['cents', 'cost', 'costs'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], width: 0.05 },
    { arc: [0.5, 0.5, 0.36, 0, 360], width: 0.02 },
    // A dollar sign.
    { arc: [0.5, 0.585, 0.105, 25, 270], ry: 0.085, width: 0.045, weight: 1.3 },
    { arc: [0.5, 0.415, 0.105, 90, -155], ry: 0.085, width: 0.045, weight: 1.3 },
    { line: [[0.5, 0.74], [0.5, 0.26]], width: 0.034 },
  ],
  motion: { kind: 'sway', seconds: 3.2, degrees: 60 },
};
