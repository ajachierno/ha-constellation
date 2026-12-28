import { disc } from './draw';
import type { Shape } from './shape';

export const sadFace: Shape = {
  id: 'sad-face',
  label: 'Sad face',
  family: 'warning',
  keywords: ['sorry to hear', 'sorry for your loss', "that's too bad", "that's a shame", 'feeling sad', 'feeling down'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], width: 0.045 },
    { fill: disc(0.34, 0.55, 0.05), weight: 2 },
    { fill: disc(0.66, 0.55, 0.05), weight: 2 },
    // Brows that rise to the middle.
    { line: [[0.22, 0.66], [0.4, 0.74]], width: 0.032 },
    { line: [[0.78, 0.66], [0.6, 0.74]], width: 0.032 },
    { arc: [0.5, 0.16, 0.2, 35, 145], width: 0.045, weight: 1.3 },
    // A tear.
    { line: [[0.75, 0.47], [0.71, 0.39], [0.72, 0.35], [0.75, 0.335], [0.78, 0.35], [0.79, 0.39], [0.75, 0.47]], width: 0.022, weight: 1.6, part: 'tear' },
  ],
  motion: { kind: 'fall', parts: ['tear'], seconds: 2.8, distance: 0.12 },
};
