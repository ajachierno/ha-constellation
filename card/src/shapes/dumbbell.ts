import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const dumbbell: Shape = {
  id: 'dumbbell',
  label: 'Dumbbell',
  family: 'good news',
  keywords: ['dumbbell', 'dumbbells', 'workout', 'workouts', 'the gym', 'home gym', 'lifting weights', 'strength training'],
  outline: [
    ...mirrored(rounded(0.2, 0.18, 0.34, 0.82, 0.04), { width: 0.045 }),
    ...mirrored(rounded(0.07, 0.29, 0.2, 0.71, 0.04), { width: 0.045 }),
    ...mirrored([[0.02, 0.5], [0.07, 0.5]], { width: 0.06 }),
    // The grip.
    { line: [[0.34, 0.55], [0.66, 0.55]], width: 0.036 },
    { line: [[0.34, 0.45], [0.66, 0.45]], width: 0.036 },
  ],
  motion: [
    { kind: 'shift', seconds: 2.2, y: 0.09 },
    { kind: 'rock', seconds: 4.4, degrees: 6 },
  ],
};
