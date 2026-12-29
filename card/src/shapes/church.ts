import { mirrored } from './draw';
import type { Shape } from './shape';

export const church: Shape = {
  id: 'church',
  label: 'Church',
  family: 'travel',
  keywords: ['church', 'churches', 'chapel', 'cathedral', 'cathedrals', 'steeple', 'church service', 'church bells'],
  outline: [
    // The cross, the spire and the tower.
    { line: [[0.5, 0.76], [0.5, 0.98]], width: 0.034, weight: 1.3 },
    { line: [[0.43, 0.91], [0.57, 0.91]], width: 0.034, weight: 1.3 },
    { line: [[0.32, 0.52], [0.5, 0.78], [0.68, 0.52], [0.32, 0.52]], width: 0.04 },
    ...mirrored([[0.36, 0.52], [0.36, 0.05]], { width: 0.04 }),
    // The nave to each side.
    ...mirrored([[0.36, 0.42], [0.05, 0.28]], { width: 0.04 }),
    ...mirrored([[0.1, 0.3], [0.1, 0.05]], { width: 0.038 }),
    { line: [[0.03, 0.05], [0.97, 0.05]], width: 0.042 },
    // The door, a round window, and one in each side.
    { line: [[0.43, 0.05], [0.43, 0.18], [0.45, 0.23], [0.5, 0.27], [0.55, 0.23], [0.57, 0.18], [0.57, 0.05]], width: 0.03 },
    { arc: [0.5, 0.4, 0.055, 0, 360], width: 0.028 },
    ...mirrored([[0.23, 0.13], [0.23, 0.22]], { width: 0.05, weight: 1.3 }),
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 22 },
};
