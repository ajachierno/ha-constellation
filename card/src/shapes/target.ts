import { disc } from './draw';
import type { Shape } from './shape';

export const target: Shape = {
  id: 'target',
  label: 'Target',
  family: 'good news',
  keywords: ['your goal', 'goals', 'on target', 'bullseye', 'step goal', 'daily goal'],
  // Also a shop, and a score in a match.
  weak: ['target', 'goal', 'aim'],
  outline: [
    { arc: [0.44, 0.44, 0.41, 0, 360], width: 0.05 },
    { arc: [0.44, 0.44, 0.25, 0, 360], width: 0.045 },
    { fill: disc(0.44, 0.44, 0.085), weight: 1.2 },
    // The arrow in the middle of it.
    { line: [[0.44, 0.44], [0.84, 0.84]], width: 0.04, weight: 1.6, part: 'arrow' },
    { line: [[0.84, 0.84], [0.84, 0.97], [0.72, 0.85], [0.72, 0.72], [0.85, 0.72], [0.97, 0.84], [0.84, 0.84]], width: 0.03, weight: 1.4, part: 'arrow' },
  ],
  // Out, and home again.
  motion: { kind: 'shift', part: 'arrow', seconds: 2.6, x: 0.03, y: 0.03 },
};
