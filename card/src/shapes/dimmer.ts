import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const LOOP = 4.4;
/** The middle of the glow, just over the plate. */
const LAMP: XY = [0.5, 0.74];

export const dimmer: Shape = {
  id: 'dimmer',
  label: 'Dimmer',
  family: 'home',
  keywords: ['dimmers', 'dimmer switch', 'dimmer switches'],
  // A room can be dimmer too.
  weak: ['dimmer'],
  outline: [
    { line: rounded(0.29, 0.03, 0.71, 0.68, 0.05), width: 0.045 },
    // A wide slot, so that the slider in it never makes a cross. It is drawn at the top, as when it is bright.
    { line: rounded(0.39, 0.1, 0.61, 0.61, 0.04), width: 0.022 },
    { fill: [[0.42, 0.44], [0.58, 0.44], [0.58, 0.58], [0.42, 0.58]], weight: 2, part: 'slider' },
    { arc: [...LAMP, 0.085, 0, 180], width: 0.04, weight: 1.4, part: 'glow' },
    ...[0, 36, 72, 108, 144, 180].map((turn): Piece => ({ line: [around(LAMP, 0.15, turn), around(LAMP, 0.25, turn)], width: 0.038, weight: 1.4, part: 'glow' })),
  ],
  motion: {
    kind: 'acts',
    seconds: LOOP,
    acts: {
      slider: { y: [[0.3, -0.31], [1.7, 0], [3, 0], [4.2, -0.31]] },
      glow: { glow: [[0.3, 0.12], [1.7, 1], [3, 1], [4.2, 0.12]] },
    },
  },
};
