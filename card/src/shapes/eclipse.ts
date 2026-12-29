import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.45, 0.5];
const MOON: XY = [0.6, 0.5];
// The two circles cross at 74 degrees up from the right of the sun.
const EDGE = 74;
const rays = [90, 120, 150, 180, 210, 240, 270].map((turn, i): Piece => ({
  line: [around(SUN, 0.33, turn), around(SUN, i % 2 ? 0.44 : 0.4, turn)],
  width: 0.036,
  weight: 1.2,
  part: 'rays',
}));

export const eclipse: Shape = {
  id: 'eclipse',
  label: 'Eclipse',
  family: 'weather',
  keywords: ['eclipse', 'eclipses', 'solar eclipse', 'lunar eclipse', 'total eclipse', 'partial eclipse', 'blood moon'],
  outline: [
    // What still shows of the sun.
    { arc: [...SUN, 0.27, EDGE, 360 - EDGE], width: 0.046 },
    ...rays,
    // The moon in front of it.
    { arc: [...MOON, 0.27, 0, 360], width: 0.046 },
    { arc: [0.68, 0.6, 0.055, 0, 360], width: 0.024 },
    { arc: [0.56, 0.41, 0.07, 0, 360], width: 0.024 },
    { arc: [0.73, 0.42, 0.035, 0, 360], width: 0.022 },
  ],
  motion: { kind: 'pulse', part: 'rays', centre: SUN, seconds: 2.8, amount: 0.08 },
};
