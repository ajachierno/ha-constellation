import { rounded } from './draw';
import type { Shape } from './shape';

export const thermos: Shape = {
  id: 'thermos',
  label: 'Thermos',
  family: 'home',
  keywords: ['thermos', 'thermoses', 'vacuum flask', 'insulated bottle', 'insulated mug', 'flask of tea', 'flask of coffee', 'keeps drinks hot'],
  outline: [
    // The cup that is its lid, with a handle of its own.
    { line: [[0.27, 0.74], [0.29, 0.94], [0.32, 0.97], [0.6, 0.97], [0.63, 0.94], [0.65, 0.74]], width: 0.044 },
    { line: [[0.64, 0.91], [0.75, 0.91], [0.79, 0.87], [0.78, 0.81], [0.73, 0.78], [0.65, 0.78]], width: 0.032 },
    { line: [[0.23, 0.74], [0.69, 0.74]], width: 0.042 },
    // The flask, with bands round it and a grip.
    { line: [[0.27, 0.74], [0.27, 0.69], [0.2, 0.62], [0.2, 0.08], [0.24, 0.03], [0.68, 0.03], [0.72, 0.08], [0.72, 0.62], [0.65, 0.69], [0.65, 0.74]], width: 0.046 },
    { line: [[0.2, 0.57], [0.72, 0.57]], width: 0.028 },
    { line: [[0.2, 0.15], [0.72, 0.15]], width: 0.028 },
    { line: [[0.72, 0.52], [0.85, 0.52], [0.89, 0.47], [0.89, 0.26], [0.85, 0.21], [0.72, 0.21]], width: 0.042 },
    { line: rounded(0.29, 0.24, 0.35, 0.48, 0.028), width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 9 },
};
