import type { Shape } from './shape';

const width = 0.045;

/** One cloud in front of another. */
export const overcast: Shape = {
  id: 'overcast',
  label: 'Overcast',
  family: 'weather',
  keywords: ['overcast', 'mostly cloudy', 'cloud cover', 'cloudy skies', 'gray skies', 'grey skies', 'heavy clouds'],
  outline: [
    // The one behind, down to where the other hides it.
    { arc: [0.4, 0.64, 0.13, 77, 213], width, part: 'back' },
    { arc: [0.6, 0.66, 0.2, 147, 0], width, part: 'back' },
    { arc: [0.8, 0.5, 0.16, 90, -90], width, part: 'back' },
    // The one in front.
    { arc: [0.182, 0.262, 0.162, 100, 270], width, part: 'front' },
    { arc: [0.372, 0.376, 0.209, 165, 20], width, part: 'front' },
    { arc: [0.609, 0.281, 0.18, 98, -90], width, part: 'front' },
    { line: [[0.182, 0.1], [0.609, 0.1]], width, part: 'front' },
  ],
  motion: [
    { kind: 'bob', part: 'back', seconds: 5, x: 0.02 },
    { kind: 'bob', part: 'front', seconds: 5, x: -0.015 },
  ],
};
