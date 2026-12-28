import { mirrored } from './draw';
import type { Shape } from './shape';

export const yoga: Shape = {
  id: 'yoga',
  label: 'Yoga',
  family: 'good news',
  keywords: ['yoga', 'meditation', 'meditate', 'mindfulness', 'deep breath', 'breathing exercise', 'stretching', 'pilates'],
  // Sitting with crossed legs, hands on the knees.
  outline: [
    { arc: [0.5, 0.84, 0.1, 0, 360], width: 0.045 },
    { line: [[0.5, 0.68], [0.5, 0.36]], width: 0.07, weight: 1.5 },
    ...mirrored([[0.5, 0.66], [0.35, 0.62], [0.24, 0.44], [0.13, 0.33]], { width: 0.048 }),
    ...mirrored([[0.5, 0.36], [0.3, 0.32], [0.08, 0.2], [0.12, 0.14], [0.36, 0.14], [0.62, 0.23]], { width: 0.05 }),
  ],
  motion: [
    { kind: 'pulse', seconds: 4.8, amount: 0.05 },
    { kind: 'bob', seconds: 4.8, y: 0.02 },
  ],
};
