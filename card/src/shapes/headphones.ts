import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const headphones: Shape = {
  id: 'headphones',
  label: 'Headphones',
  family: 'media',
  keywords: ['headphones', 'headphone', 'headset', 'headsets', 'earbuds', 'earphones', 'airpods', 'noise cancelling'],
  outline: [
    { arc: [0.5, 0.5, 0.41, 0, 180], width: 0.055, weight: 1.2 },
    { arc: [0.5, 0.5, 0.33, 25, 155], width: 0.022 },
    ...mirrored([[0.09, 0.5], [0.09, 0.4]], { width: 0.055 }),
    // The cups, with their pads on the inside.
    ...mirrored(rounded(0.05, 0.08, 0.22, 0.42, 0.06), { width: 0.042, weight: 1.2 }),
    ...mirrored([[0.29, 0.12], [0.29, 0.38]], { width: 0.055 }),
  ],
  // To the beat.
  motion: { kind: 'rock', seconds: 1.6, degrees: 7 },
};
