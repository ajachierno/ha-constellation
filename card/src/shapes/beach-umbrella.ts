import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = (-24 * Math.PI) / 180;
/** A place under the canopy: `x` along its rim from the pole, and `y` up the pole. */
const on = (x: number, y: number): XY => [
  0.55 + x * Math.cos(TILT) - y * Math.sin(TILT),
  0.54 + x * Math.sin(TILT) + y * Math.cos(TILT),
];
const dome = (wide: number): XY[] =>
  Array.from({ length: 25 }, (_, i): XY => on(wide * Math.cos((i * Math.PI) / 24), 0.34 * Math.sin((i * Math.PI) / 24)));

export const beachUmbrella: Shape = {
  id: 'beach-umbrella',
  label: 'Beach umbrella',
  family: 'weather',
  keywords: ['beach umbrella', 'beach umbrellas', 'parasol', 'parasols', 'patio umbrella', 'patio umbrellas', 'sun umbrella', 'day at the beach'],
  outline: [
    // The canopy and its stripes, leaning into the sun.
    { line: dome(0.44), width: 0.046 },
    { line: [on(-0.44, 0), on(0.44, 0)], width: 0.04 },
    { line: dome(0.16), width: 0.028 },
    { line: [on(0, 0.34), on(0, 0.4)], width: 0.036 },
    // The pole, down into a heap of sand.
    { line: [on(0, 0), on(0, -0.44)], width: 0.042 },
    { line: [[0.02, 0.09], [0.2, 0.1], [0.29, 0.16], [0.38, 0.18], [0.47, 0.16], [0.56, 0.1], [0.98, 0.09]], width: 0.038 },
    ...([[0.12, 0.04], [0.34, 0.09], [0.45, 0.05], [0.68, 0.04], [0.86, 0.04]] as const).map(([x, y]): Piece => ({ fill: disc(x, y, 0.013), weight: 2 })),
  ],
  motion: { kind: 'rock', seconds: 4, degrees: 5 },
};
