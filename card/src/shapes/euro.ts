import type { Shape } from './shape';

export const euro: Shape = {
  id: 'euro',
  label: 'Euro',
  family: 'money',
  keywords: ['euro', 'euros', 'euro sign', 'eurozone', 'european central bank'],
  outline: [
    { arc: [0.6, 0.5, 0.42, 48, 312], ry: 0.45, width: 0.08 },
    { line: [[0.06, 0.585], [0.68, 0.585]], width: 0.06 },
    { line: [[0.06, 0.415], [0.64, 0.415]], width: 0.06 },
  ],
  motion: { kind: 'sway', seconds: 3.6, degrees: 45 },
};
