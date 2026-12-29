import { mirrored } from './draw';
import type { Shape } from './shape';

/** Stepped walls of rock on both sides of a river. */
export const canyon: Shape = {
  id: 'canyon',
  label: 'Canyon',
  family: 'travel',
  keywords: ['canyon', 'canyons', 'grand canyon', 'canyonlands', 'ravine', 'ravines', 'deep gorge'],
  outline: [
    ...mirrored([[0.03, 0.9], [0.2, 0.9], [0.23, 0.7], [0.31, 0.68], [0.33, 0.51], [0.41, 0.49], [0.44, 0.37]], { width: 0.048 }),
    // The foot of the walls, and cracks down their faces.
    ...mirrored([[0.44, 0.37], [0.28, 0.27], [0.03, 0.19]], { width: 0.036 }),
    ...mirrored([[0.03, 0.7], [0.23, 0.7]], { width: 0.03 }),
    ...mirrored([[0.03, 0.49], [0.12, 0.51], [0.33, 0.51]], { width: 0.03 }),
    ...mirrored([[0.12, 0.83], [0.13, 0.76]], { width: 0.026 }),
    ...mirrored([[0.1, 0.64], [0.11, 0.57]], { width: 0.026 }),
    ...mirrored([[0.22, 0.64], [0.23, 0.57]], { width: 0.026 }),
    ...mirrored([[0.12, 0.43], [0.13, 0.29]], { width: 0.026 }),
    ...mirrored([[0.27, 0.45], [0.28, 0.35]], { width: 0.026 }),
    // The river, wider as it comes nearer.
    { line: [[0.48, 0.37], [0.45, 0.3], [0.48, 0.23], [0.42, 0.15], [0.29, 0.05]], width: 0.036, part: 'river' },
    { line: [[0.51, 0.37], [0.5, 0.3], [0.57, 0.23], [0.6, 0.15], [0.55, 0.05]], width: 0.036, part: 'river' },
    // The sun between the walls.
    { arc: [0.5, 0.78, 0.085, 0, 360], width: 0.036 },
  ],
  motion: [
    { kind: 'sway', seconds: 5, degrees: 12 },
    { kind: 'bob', part: 'river', seconds: 2.4, y: 0.015 },
  ],
};
