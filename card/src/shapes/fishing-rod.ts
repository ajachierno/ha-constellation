import type { Shape } from './shape';

export const fishingRod: Shape = {
  id: 'fishing-rod',
  label: 'Fishing rod',
  family: 'good news',
  keywords: ['fishing', 'fishing rod', 'fishing trip', 'fishing pole', 'fishing license', 'go fishing'],
  outline: [
    // The grip, and the rod bending to its tip.
    { line: [[0.05, 0.08], [0.24, 0.34]], width: 0.07, weight: 1.5 },
    { line: [[0.24, 0.34], [0.44, 0.62], [0.58, 0.79], [0.7, 0.9], [0.82, 0.94]], width: 0.034 },
    // The reel and its handle.
    { arc: [0.33, 0.27, 0.085, 0, 360], width: 0.034 },
    { line: [[0.33, 0.27], [0.43, 0.17], [0.48, 0.17]], width: 0.028 },
    // The line, a float and the hook.
    { line: [[0.82, 0.94], [0.82, 0.62]], width: 0.014, weight: 1.4 },
    { arc: [0.82, 0.55, 0.065, 0, 360], width: 0.032 },
    { line: [[0.755, 0.55], [0.885, 0.55]], width: 0.024 },
    { line: [[0.82, 0.48], [0.82, 0.2]], width: 0.03 },
    { arc: [0.73, 0.2, 0.09, 0, -180], width: 0.034, weight: 1.2 },
    { line: [[0.64, 0.2], [0.64, 0.29], [0.7, 0.22]], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 7 },
};
