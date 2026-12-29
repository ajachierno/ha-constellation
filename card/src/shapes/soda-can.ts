import { mirrored } from './draw';
import type { Shape } from './shape';

export const sodaCan: Shape = {
  id: 'soda-can',
  label: 'Soda can',
  family: 'home',
  keywords: ['soda can', 'soda cans', 'can of soda', 'cans of soda', 'soft drink', 'soft drinks', 'fizzy drink', 'fizzy drinks', 'sparkling water', 'seltzer', 'ginger ale', 'root beer', 'energy drink', 'energy drinks'],
  outline: [
    { arc: [0.5, 0.89, 0.2, 0, 360], ry: 0.055, width: 0.036 },
    // The ring pull.
    { arc: [0.52, 0.89, 0.07, 0, 360], ry: 0.018, width: 0.018 },
    ...mirrored([[0.7, 0.89], [0.77, 0.79], [0.77, 0.15], [0.7, 0.07]], { width: 0.045 }),
    { arc: [0.5, 0.79, 0.27, 180, 360], ry: 0.06, width: 0.03 },
    { arc: [0.5, 0.15, 0.27, 180, 360], ry: 0.06, width: 0.03 },
    { arc: [0.5, 0.07, 0.2, 180, 360], ry: 0.035, width: 0.04 },
    // Bubbles, which rise.
    { arc: [0.41, 0.28, 0.05, 0, 360], width: 0.028, part: 'low' },
    { arc: [0.58, 0.4, 0.065, 0, 360], width: 0.028, part: 'middle' },
    { arc: [0.42, 0.55, 0.045, 0, 360], width: 0.028, part: 'high' },
  ],
  motion: { kind: 'fall', parts: ['low', 'middle', 'high'], seconds: 2.6, distance: -0.07 },
};
