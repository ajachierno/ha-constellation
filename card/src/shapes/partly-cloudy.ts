import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.62, 0.55];
const width = 0.045;

export const partlyCloudy: Shape = {
  id: 'partly-cloudy',
  label: 'Partly cloudy',
  family: 'weather',
  keywords: ['partly cloudy', 'partly sunny', 'mostly sunny', 'scattered clouds', 'sun and clouds', 'sunny spells', 'sunny intervals', 'a few clouds'],
  outline: [
    // The sun, down to where the cloud hides it.
    { arc: [...SUN, 0.17, -50, 172], width: 0.05, weight: 1.2 },
    ...[-20, 15, 50, 85, 120, 155].map((turn): Piece => ({
      line: [around(SUN, 0.24, turn), around(SUN, 0.35, turn)],
      width: 0.04,
      part: 'rays',
    })),
    // The cloud in front.
    { arc: [0.183, 0.263, 0.153, 100, 270], width },
    { arc: [0.363, 0.371, 0.198, 165, 20], width },
    { arc: [0.588, 0.281, 0.171, 98, -90], width },
    { line: [[0.183, 0.11], [0.588, 0.11]], width },
  ],
  motion: { kind: 'pulse', part: 'rays', centre: SUN, seconds: 2.6, amount: 0.07 },
};
