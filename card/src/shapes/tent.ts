import type { Shape } from './shape';

export const tent: Shape = {
  id: 'tent',
  label: 'Tent',
  family: 'travel',
  keywords: ['tent', 'tents', 'camping', 'campsite', 'campground', 'camping trip', 'sleeping bag'],
  outline: [
    // The front, with its poles crossed at the top.
    { line: [[0.06, 0.14], [0.4, 0.87]], width: 0.046 },
    { line: [[0.32, 0.87], [0.66, 0.14]], width: 0.046 },
    // The ridge and the side.
    { line: [[0.36, 0.785], [0.74, 0.7], [0.96, 0.14]], width: 0.044 },
    { line: [[0.02, 0.14], [0.98, 0.14]], width: 0.042 },
    // The way in, with one side tied back.
    { line: [[0.36, 0.6], [0.24, 0.14]], width: 0.034 },
    { line: [[0.36, 0.6], [0.41, 0.36], [0.48, 0.14]], width: 0.034 },
    { line: [[0.36, 0.6], [0.36, 0.14]], width: 0.022 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 30 },
};
