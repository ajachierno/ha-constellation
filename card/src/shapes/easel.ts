import type { Shape } from './shape';

export const easel: Shape = {
  id: 'easel',
  label: 'Easel',
  family: 'media',
  keywords: ['easel', 'easels', 'blank canvas', 'art class', 'art classes', 'oil painting', 'oil paintings', 'art studio', 'art supplies'],
  outline: [
    // The canvas, with hills and a sun.
    { line: [[0.13, 0.32], [0.87, 0.32], [0.87, 0.84], [0.13, 0.84], [0.13, 0.32]], width: 0.045, weight: 1.2 },
    { line: [[0.15, 0.42], [0.35, 0.64], [0.49, 0.48], [0.6, 0.59], [0.85, 0.38]], width: 0.032 },
    { arc: [0.68, 0.71, 0.06, 0, 360], width: 0.03 },
    // The ledge it stands on, and the mast behind.
    { line: [[0.07, 0.27], [0.93, 0.27]], width: 0.045 },
    { line: [[0.5, 0.86], [0.5, 0.98]], width: 0.045, weight: 1.2 },
    { line: [[0.42, 0.88], [0.58, 0.88]], width: 0.036 },
    // The legs.
    { line: [[0.27, 0.26], [0.17, 0.02]], width: 0.042 },
    { line: [[0.73, 0.26], [0.83, 0.02]], width: 0.042 },
    { line: [[0.5, 0.26], [0.5, 0.07]], width: 0.036 },
  ],
  motion: { kind: 'sway', seconds: 3.4, degrees: 22 },
};
