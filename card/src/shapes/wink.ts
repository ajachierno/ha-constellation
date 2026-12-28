import { disc } from './draw';
import type { Shape } from './shape';

export const wink: Shape = {
  id: 'wink',
  label: 'Winking face',
  family: 'good news',
  keywords: ['just kidding', 'only joking', 'our little secret', 'between you and me', 'wink'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], width: 0.045 },
    { fill: disc(0.33, 0.58, 0.058), weight: 2 },
    { arc: [0.33, 0.63, 0.12, 40, 140], width: 0.03 },
    // The eye that is shut.
    { line: [[0.56, 0.58], [0.8, 0.58]], width: 0.05, weight: 1.4 },
    // A smile up on that side.
    { arc: [0.53, 0.46, 0.23, 215, 355], width: 0.045, weight: 1.3 },
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 12 },
};
