import { mirrored } from './draw';
import type { Shape } from './shape';

export const prayerHands: Shape = {
  id: 'prayer-hands',
  label: 'Prayer hands',
  family: 'good news',
  keywords: ['pray', 'praying', 'prayer', 'prayers', 'thoughts and prayers', 'say grace', 'prayer hands', 'evening prayer', 'morning prayer'],
  outline: [
    // Two palms pressed together, seen from the side of the thumbs.
    { line: [[0.5, 0.9], [0.5, 0.42]], width: 0.03 },
    ...mirrored(
      [[0.5, 0.9], [0.485, 0.95], [0.45, 0.965], [0.415, 0.94], [0.395, 0.87], [0.365, 0.72], [0.33, 0.6], [0.27, 0.48], [0.17, 0.35]],
      { width: 0.042 },
    ),
    // The thumbs.
    ...mirrored([[0.36, 0.44], [0.395, 0.56], [0.425, 0.605], [0.455, 0.595], [0.46, 0.55], [0.445, 0.46], [0.42, 0.34], [0.335, 0.2]], { width: 0.034 }),
    // The cuffs.
    ...mirrored([[0.13, 0.4], [0.38, 0.17], [0.28, 0.04], [0.03, 0.27], [0.13, 0.4]], { width: 0.04 }),
  ],
  motion: { kind: 'bob', seconds: 4, y: 0.02 },
};
