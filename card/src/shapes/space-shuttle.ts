import { mirrored } from './draw';
import type { Shape } from './shape';

export const spaceShuttle: Shape = {
  id: 'space-shuttle',
  label: 'Space shuttle',
  family: 'travel',
  keywords: ['space shuttle', 'space shuttles', 'shuttle launch', 'spaceplane', 'space plane', 'shuttle mission', 'shuttle program'],
  outline: [
    // The nose and the sides.
    ...mirrored([[0.5, 0.97], [0.44, 0.94], [0.395, 0.86], [0.38, 0.76], [0.38, 0.22]], { width: 0.044 }),
    // The wings, which start narrow and then spread.
    ...mirrored([[0.38, 0.62], [0.31, 0.44], [0.08, 0.26], [0.08, 0.19], [0.38, 0.19]], { width: 0.044 }),
    // The windows.
    { line: [[0.43, 0.8], [0.46, 0.85], [0.54, 0.85], [0.57, 0.8], [0.43, 0.8]], width: 0.026 },
    // The doors of the hold.
    { line: [[0.44, 0.7], [0.56, 0.7], [0.56, 0.36], [0.44, 0.36], [0.44, 0.7]], width: 0.026 },
    { line: [[0.5, 0.7], [0.5, 0.36]], width: 0.018 },
    // The tail, from above, and the engines.
    { line: [[0.5, 0.3], [0.5, 0.19]], width: 0.036 },
    { line: [[0.38, 0.19], [0.62, 0.19]], width: 0.04 },
    ...mirrored([[0.41, 0.19], [0.385, 0.125], [0.475, 0.125], [0.45, 0.19]], { width: 0.028 }),
    ...mirrored([[0.4, 0.09], [0.43, 0.02], [0.46, 0.09]], { width: 0.028, part: 'fire' }),
  ],
  motion: [
    { kind: 'bob', seconds: 2.8, y: 0.02 },
    { kind: 'flash', seconds: 1.8, low: 0.75 },
  ],
};
