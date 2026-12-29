import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.56];
const RADIUS = 0.33;
const TURNS = [0, 45, 90, 135, 180, 225, 270, 315];

export const ferrisWheel: Shape = {
  id: 'ferris-wheel',
  label: 'Ferris wheel',
  family: 'good news',
  keywords: ['ferris wheel', 'ferris wheels', 'big wheel', 'fairground', 'fairgrounds', 'state fair', 'county fair', 'boardwalk'],
  outline: [
    { arc: [...HUB, RADIUS, 0, 360], width: 0.038, part: 'wheel' },
    ...TURNS.map((turn): Piece => ({ line: [around(HUB, 0.05, turn), around(HUB, RADIUS, turn)], width: 0.02, part: 'wheel' })),
    // The cabins.
    ...TURNS.map((turn): Piece => ({ fill: disc(...around(HUB, RADIUS + 0.04, turn), 0.055), weight: 0.9, part: 'wheel' })),
    { fill: disc(...HUB, 0.045), weight: 1.6 },
    // The stand.
    { line: [[0.24, 0.04], HUB, [0.76, 0.04]], width: 0.042, weight: 1.2 },
    { line: [[0.14, 0.04], [0.86, 0.04]], width: 0.046 },
  ],
  motion: { kind: 'hands', pivot: HUB, turns: { wheel: 12 } },
};
