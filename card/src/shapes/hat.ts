import type { Shape } from './shape';

export const hat: Shape = {
  id: 'hat',
  label: 'Top hat',
  family: 'home',
  keywords: ['hat', 'hats', 'top hat', 'hat and gloves'],
  except: ['hat trick', 'hats off', 'at the drop of a hat'],
  outline: [
    { arc: [0.5, 0.86, 0.29, 0, 360], ry: 0.06, width: 0.04 },
    { line: [[0.21, 0.86], [0.27, 0.6], [0.28, 0.27]], width: 0.045 },
    { line: [[0.79, 0.86], [0.73, 0.6], [0.72, 0.27]], width: 0.045 },
    // The band round it.
    { arc: [0.5, 0.43, 0.22, 180, 360], ry: 0.05, width: 0.03 },
    { arc: [0.5, 0.29, 0.22, 180, 360], ry: 0.05, width: 0.04 },
    // The brim, out of sight behind the crown.
    { arc: [0.5, 0.25, 0.47, 119, 421], ry: 0.13, width: 0.045 },
  ],
  // Raised in greeting.
  motion: [
    { kind: 'shift', seconds: 3, y: 0.05 },
    { kind: 'rock', seconds: 3, degrees: 8 },
  ],
};
