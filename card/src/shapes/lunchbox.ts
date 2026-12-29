import { rounded } from './draw';
import type { Shape } from './shape';

export const lunchbox: Shape = {
  id: 'lunchbox',
  label: 'Lunchbox',
  family: 'home',
  keywords: ['lunchbox', 'lunchboxes', 'lunch box', 'lunch boxes', 'packed lunch', 'pack a lunch', 'pack lunch', 'pack lunches', 'school lunch', 'lunch bag', 'bento box', 'lunch break'],
  outline: [
    { line: rounded(0.04, 0.06, 0.96, 0.74, 0.1), width: 0.046, weight: 1.1 },
    { line: [[0.32, 0.74], [0.33, 0.86], [0.39, 0.93], [0.61, 0.93], [0.67, 0.86], [0.68, 0.74]], width: 0.046 },
    // The lid and its two clasps.
    { line: [[0.04, 0.56], [0.96, 0.56]], width: 0.03 },
    { line: rounded(0.17, 0.49, 0.29, 0.63, 0.025), width: 0.028 },
    { line: rounded(0.71, 0.49, 0.83, 0.63, 0.025), width: 0.028 },
    // An apple on the front.
    { line: [[0.5, 0.4], [0.44, 0.43], [0.38, 0.4], [0.355, 0.32], [0.38, 0.22], [0.44, 0.15], [0.5, 0.165], [0.56, 0.15], [0.62, 0.22], [0.645, 0.32], [0.62, 0.4], [0.56, 0.43], [0.5, 0.4]], width: 0.032 },
    { line: [[0.5, 0.4], [0.51, 0.45], [0.55, 0.49]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 8 },
};
