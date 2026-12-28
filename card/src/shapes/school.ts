import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

export const school: Shape = {
  id: 'school',
  label: 'School',
  family: 'travel',
  keywords: ['school', 'schools', 'classroom', 'kindergarten', 'preschool', 'field trip'],
  weak: ['class', 'classes', 'teacher', 'teachers'],
  except: ['old school'],
  outline: [
    { line: [[0.02, 0.05], [0.98, 0.05]], width: 0.042 },
    ...mirrored([[0.3, 0.42], [0.05, 0.42], [0.05, 0.05]], { width: 0.042 }),
    { line: [[0.3, 0.05], [0.3, 0.52]], width: 0.036 },
    { line: [[0.7, 0.05], [0.7, 0.52]], width: 0.036 },
    { line: [[0.23, 0.48], [0.5, 0.7], [0.77, 0.48]], width: 0.045, weight: 1.2 },
    // The clock, ten past ten or so.
    { arc: [0.5, 0.45, 0.085, 0, 360], width: 0.028, weight: 1.2 },
    { line: [[0.5, 0.5], [0.5, 0.45], [0.54, 0.45]], width: 0.02, weight: 1.3 },
    { line: [[0.41, 0.05], [0.41, 0.26], [0.59, 0.26], [0.59, 0.05]], width: 0.032 },
    { line: [[0.5, 0.05], [0.5, 0.26]], width: 0.02 },
    ...mirrored([[0.12, 0.17], [0.12, 0.31], [0.23, 0.31], [0.23, 0.17], [0.12, 0.17]], { width: 0.024 }),
    ...mirrored([[0.12, 0.24], [0.23, 0.24]], { width: 0.016 }),
    { line: [[0.5, 0.7], [0.5, 0.97]], width: 0.028 },
    { line: [[0.5, 0.97], [0.7, 0.95], [0.7, 0.83], [0.5, 0.84]], width: 0.028, weight: 1.2, part: 'flag' },
  ],
  motion: { kind: 'pulse', part: 'flag', centre: [0.5, 0.9], seconds: 1.5, amount: 0.12 },
};
