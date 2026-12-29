import type { Shape } from './shape';

export const yen: Shape = {
  id: 'yen',
  label: 'Yen',
  family: 'money',
  keywords: ['yen', 'japanese yen', 'yuan', 'chinese yuan', 'renminbi', 'bank of japan', 'nikkei'],
  outline: [
    { line: [[0.14, 0.95], [0.5, 0.5]], width: 0.08 },
    { line: [[0.86, 0.95], [0.5, 0.5]], width: 0.08 },
    { line: [[0.5, 0.5], [0.5, 0.05]], width: 0.08 },
    { line: [[0.22, 0.44], [0.78, 0.44]], width: 0.06 },
    { line: [[0.22, 0.26], [0.78, 0.26]], width: 0.06 },
  ],
  motion: { kind: 'sway', seconds: 3.6, degrees: 45 },
};
