import type { Shape } from './shape';

export const cash: Shape = {
  id: 'cash',
  label: 'Cash',
  family: 'money',
  keywords: ['cash', 'banknote', 'banknotes', 'dollar bill', 'dollar bills', 'stack of cash', 'in cash', 'cash back', 'cash flow', 'pay cash', 'petty cash'],
  outline: [
    { line: [[0.02, 0.17], [0.02, 0.63], [0.82, 0.63], [0.82, 0.17], [0.02, 0.17]], width: 0.04 },
    // What shows of the two notes behind.
    { line: [[0.1, 0.64], [0.1, 0.73], [0.9, 0.73], [0.9, 0.27], [0.83, 0.27]], width: 0.034 },
    { line: [[0.18, 0.74], [0.18, 0.83], [0.98, 0.83], [0.98, 0.37], [0.91, 0.37]], width: 0.034 },
    // A dollar sign in a ring.
    { arc: [0.42, 0.4, 0.17, 0, 360], width: 0.03 },
    { arc: [0.42, 0.435, 0.05, 25, 270], ry: 0.035, width: 0.028, weight: 1.4 },
    { arc: [0.42, 0.365, 0.05, 90, -155], ry: 0.035, width: 0.028, weight: 1.4 },
    { line: [[0.42, 0.51], [0.42, 0.29]], width: 0.02, weight: 1.4 },
    { arc: [0.13, 0.4, 0.035, 0, 360], width: 0.024 },
    { arc: [0.71, 0.4, 0.035, 0, 360], width: 0.024 },
  ],
  motion: { kind: 'sway', seconds: 4, degrees: 32 },
};
