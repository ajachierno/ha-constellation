import { rounded } from './draw';
import type { Shape } from './shape';

export const atm: Shape = {
  id: 'atm',
  label: 'Cash machine',
  family: 'money',
  keywords: ['atm', 'atms', 'cash machine', 'cash machines', 'cash withdrawal', 'withdraw cash', 'withdraw money', 'pin number'],
  weak: ['withdrawal', 'withdrawals'],
  outline: [
    { line: rounded(0.12, 0.03, 0.88, 0.97, 0.05), width: 0.045 },
    // The letters A, T and M.
    { line: [[0.23, 0.74], [0.31, 0.9], [0.39, 0.74]], width: 0.036, weight: 1.3 },
    { line: [[0.265, 0.795], [0.355, 0.795]], width: 0.028, weight: 1.3 },
    { line: [[0.42, 0.9], [0.56, 0.9]], width: 0.036, weight: 1.3 },
    { line: [[0.49, 0.9], [0.49, 0.74]], width: 0.036, weight: 1.3 },
    { line: [[0.61, 0.74], [0.61, 0.9], [0.69, 0.8], [0.77, 0.9], [0.77, 0.74]], width: 0.036, weight: 1.3 },
    { line: rounded(0.24, 0.46, 0.76, 0.66, 0.02), width: 0.034 },
    // The slot, and a banknote coming out of it.
    { line: [[0.22, 0.35], [0.78, 0.35]], width: 0.05, weight: 1.2 },
    { line: [[0.32, 0.33], [0.32, 0.12], [0.68, 0.12], [0.68, 0.33]], width: 0.034, part: 'note' },
    { arc: [0.5, 0.225, 0.055, 0, 360], width: 0.028, part: 'note' },
  ],
  motion: { kind: 'bob', part: 'note', seconds: 2.4, y: 0.02 },
};
