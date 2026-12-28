import type { Shape } from './shape';

export const golf: Shape = {
  id: 'golf',
  label: 'Golf',
  family: 'good news',
  keywords: ['golf', 'golfing', 'golf course', 'tee time', 'hole in one', 'round of golf', 'driving range'],
  outline: [
    // The green, and the hole in it.
    { arc: [0.5, 0.2, 0.47, 0, 360], ry: 0.15, width: 0.04 },
    { arc: [0.36, 0.23, 0.09, 0, 360], ry: 0.035, width: 0.028 },
    { line: [[0.36, 0.23], [0.36, 0.96]], width: 0.04 },
    { line: [[0.36, 0.95], [0.8, 0.8], [0.36, 0.64]], width: 0.042 },
    { arc: [0.72, 0.24, 0.06, 0, 360], width: 0.036, weight: 1.6, part: 'ball' },
  ],
  motion: { kind: 'shift', part: 'ball', seconds: 3, x: -0.36 },
};
