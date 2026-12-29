import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.5, 0.5];
const ring = (radius: number): Piece => ({ arc: [...SUN, radius, 0, 360], width: 0.018 });
const planet = (radius: number, degrees: number, size: number, part: string): Piece => ({
  fill: disc(...around(SUN, radius, degrees), size),
  weight: 1.7,
  part,
});

export const solarSystem: Shape = {
  id: 'solar-system',
  label: 'Solar system',
  family: 'data',
  keywords: ['solar system', 'our solar system', 'planets in the solar system', 'around the sun', 'planetary alignment', 'planet parade', 'neptune', 'uranus', 'heliocentric', 'inner planets', 'outer planets'],
  outline: [
    { fill: disc(...SUN, 0.055), weight: 1.5 },
    ...Array.from({ length: 8 }, (_, i): Piece => ({ line: [around(SUN, 0.075, i * 45), around(SUN, 0.12, i * 45)], width: 0.024 })),
    ring(0.2),
    ring(0.32),
    ring(0.44),
    planet(0.2, 200, 0.034, 'inner'),
    planet(0.32, 55, 0.046, 'middle'),
    planet(0.44, 310, 0.055, 'outer'),
    planet(0.44, 140, 0.038, 'outer'),
  ],
  motion: { kind: 'hands', pivot: SUN, turns: { inner: 5, middle: 9, outer: 16 } },
};
