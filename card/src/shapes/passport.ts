import { rounded } from './draw';
import type { Shape } from './shape';

export const passport: Shape = {
  id: 'passport',
  label: 'Passport',
  family: 'travel',
  keywords: ['passport', 'passports', 'visa application', 'travel visa', 'customs', 'abroad', 'overseas'],
  outline: [
    { line: rounded(0.16, 0.03, 0.84, 0.97, 0.07), width: 0.045 },
    { line: [[0.25, 0.04], [0.25, 0.96]], width: 0.02 },
    { arc: [0.545, 0.6, 0.2, 0, 360], width: 0.032 },
    { arc: [0.545, 0.6, 0.085, 0, 360], ry: 0.2, width: 0.02, part: 'globe' },
    { line: [[0.345, 0.6], [0.745, 0.6]], width: 0.02 },
    { line: [[0.375, 0.7], [0.715, 0.7]], width: 0.016 },
    { line: [[0.375, 0.5], [0.715, 0.5]], width: 0.016 },
    { line: [[0.36, 0.25], [0.73, 0.25]], width: 0.042, weight: 1.3 },
    { line: [[0.43, 0.15], [0.66, 0.15]], width: 0.028 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 34 },
};
