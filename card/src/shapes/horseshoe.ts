import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.47];
const bow = (radius: number): XY[] => Array.from({ length: 41 }, (_, i) => around(MIDDLE, radius, 152 + i * 5.9));

export const horseshoe: Shape = {
  id: 'horseshoe',
  label: 'Horseshoe',
  family: 'good news',
  keywords: ['horseshoe', 'horseshoes', 'lucky charm', 'lucky charms', 'horse race', 'horse races', 'horse racing', 'kentucky derby', 'racetrack', 'jockey'],
  outline: [
    // Out round the bow, over one heel, and back round the inside.
    {
      line: [...bow(0.42), [0.77, 0.94], [0.6, 0.9], ...bow(0.24).reverse(), [0.4, 0.9], [0.23, 0.94], around(MIDDLE, 0.42, 152)],
      width: 0.044,
    },
    // The nail holes.
    ...[163, 192, 221, 319, 348, 377].map((turn): Piece => ({ fill: disc(...around(MIDDLE, 0.33, turn), 0.028), weight: 2 })),
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 11 },
};
