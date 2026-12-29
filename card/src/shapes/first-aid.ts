import { rounded } from './draw';
import type { Shape, XY } from './shape';

const CROSS: XY[] = [
  [0.44, 0.63], [0.56, 0.63], [0.56, 0.49], [0.7, 0.49], [0.7, 0.37], [0.56, 0.37], [0.56, 0.23], [0.44, 0.23], [0.44, 0.37],
  [0.3, 0.37], [0.3, 0.49], [0.44, 0.49], [0.44, 0.63],
];

export const firstAid: Shape = {
  id: 'first-aid',
  label: 'First aid case',
  family: 'warning',
  keywords: ['first aid', 'medical kit', 'medicine cabinet', 'antiseptic', 'disinfectant', 'poison control', 'sprain', 'sprained', 'nosebleed', 'cpr', 'symptom', 'symptoms'],
  outline: [
    { line: rounded(0.04, 0.09, 0.96, 0.77, 0.09), width: 0.05 },
    { line: [[0.33, 0.77], [0.33, 0.87], [0.37, 0.91], [0.63, 0.91], [0.67, 0.87], [0.67, 0.77]], width: 0.046 },
    { line: CROSS, width: 0.036, part: 'cross' },
    { fill: CROSS, weight: 0.5, part: 'cross' },
  ],
  motion: { kind: 'pulse', part: 'cross', centre: [0.5, 0.43], seconds: 1.8, amount: 0.12 },
};
