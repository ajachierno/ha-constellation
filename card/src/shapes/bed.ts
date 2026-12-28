import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const bed: Shape = {
  id: 'bed',
  label: 'Bed',
  family: 'home',
  keywords: ['in bed', 'your bed', 'make the bed', 'bed is', 'go to bed', 'mattress', 'duvet', 'pillow', 'pillows'],
  weak: ['bed', 'beds', 'bedroom', 'bedrooms'],
  // From the foot of it.
  outline: [
    { line: [[0.12, 0.5], [0.12, 0.82], [0.16, 0.88], [0.22, 0.9], [0.78, 0.9], [0.84, 0.88], [0.88, 0.82], [0.88, 0.5]], width: 0.045 },
    { line: rounded(0.2, 0.54, 0.47, 0.72, 0.06), width: 0.035 },
    { line: rounded(0.53, 0.54, 0.8, 0.72, 0.06), width: 0.035 },
    // The blanket, with its edge folded over.
    { line: [[0.12, 0.5], [0.88, 0.5], [0.96, 0.24], [0.04, 0.24], [0.12, 0.5]], width: 0.045 },
    { line: [[0.09, 0.4], [0.91, 0.4]], width: 0.028 },
    ...mirrored([[0.04, 0.24], [0.04, 0.09]], { width: 0.045 }),
    { line: [[0.04, 0.15], [0.96, 0.15]], width: 0.035 },
  ],
  // Slow, like the breath of someone asleep.
  motion: { kind: 'pulse', seconds: 4.2, amount: 0.05 },
};
