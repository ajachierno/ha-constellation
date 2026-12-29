import type { Shape } from './shape';

export const ladle: Shape = {
  id: 'ladle',
  label: 'Soup ladle',
  family: 'home',
  keywords: ['ladle', 'ladles', 'soup ladle', 'broth', 'gravy', 'chowder', 'bisque'],
  outline: [
    // The cup, seen a little from above.
    { arc: [0.36, 0.34, 0.27, 0, 360], ry: 0.065, width: 0.034 },
    { arc: [0.36, 0.34, 0.27, 180, 360], ry: 0.29, width: 0.046 },
    { arc: [0.36, 0.33, 0.17, 205, 262], ry: 0.18, width: 0.02 },
    // The long handle, hooked at the top.
    { line: [[0.63, 0.34], [0.69, 0.5], [0.75, 0.72], [0.77, 0.84], [0.8, 0.92], [0.86, 0.955], [0.92, 0.93], [0.945, 0.87], [0.93, 0.8]], width: 0.05, weight: 1.3 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 12 },
};
