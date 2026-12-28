import { rounded } from './draw';
import type { Shape } from './shape';

export const toilet: Shape = {
  id: 'toilet',
  label: 'Toilet',
  family: 'home',
  keywords: ['toilet', 'toilets', 'toilet seat', 'flush', 'flushed', 'flushing', 'restroom'],
  except: ['toilet paper'],
  // From the side.
  outline: [
    // The tank and its lid.
    { line: [[0.13, 0.86], [0.16, 0.5], [0.38, 0.5], [0.38, 0.86]], width: 0.045 },
    { line: [[0.09, 0.89], [0.42, 0.89]], width: 0.06 },
    { line: [[0.25, 0.76], [0.33, 0.76]], width: 0.035 },
    // The seat.
    { line: rounded(0.36, 0.46, 0.93, 0.54, 0.035), width: 0.035 },
    // The bowl, down to the foot.
    { line: [[0.88, 0.46], [0.86, 0.36], [0.79, 0.28], [0.7, 0.23], [0.67, 0.17], [0.7, 0.07], [0.28, 0.07], [0.3, 0.2], [0.27, 0.34], [0.2, 0.5]], width: 0.05 },
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 28 },
  depth: 0.16,
};
