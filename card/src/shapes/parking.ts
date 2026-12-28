import { rounded } from './draw';
import type { Shape } from './shape';

export const parking: Shape = {
  id: 'parking',
  label: 'Parking sign',
  family: 'travel',
  keywords: ['parking', 'parking lot', 'parking spot', 'parking space', 'parking garage', 'parked', 'parking ticket'],
  outline: [
    { line: rounded(0.05, 0.05, 0.95, 0.95, 0.13), width: 0.05 },
    { line: [[0.37, 0.2], [0.37, 0.8], [0.54, 0.8]], width: 0.1, weight: 1.7 },
    { arc: [0.54, 0.635, 0.165, 90, -90], width: 0.1, weight: 1.7 },
    { line: [[0.54, 0.47], [0.37, 0.47]], width: 0.1, weight: 1.7 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 36 },
};
