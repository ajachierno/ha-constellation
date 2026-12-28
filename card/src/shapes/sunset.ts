import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.5, 0.4];
const rays = [15, 45, 135, 165].map((angle): Piece => ({
  line: [around(SUN, 0.32, angle), around(SUN, 0.45, angle)],
  width: 0.04,
}));
const water = (y: number, left: number, right: number): Piece => ({
  line: Array.from({ length: 41 }, (_, i): XY => {
    const x = left + ((right - left) * i) / 40;
    return [x, y + 0.025 * Math.cos(((x - 0.5) / 0.24) * 2 * Math.PI)];
  }),
  width: 0.036,
  part: 'water',
});

export const sunset: Shape = {
  id: 'sunset',
  label: 'Sunset',
  family: 'time',
  keywords: ['sunset', 'sunsets', 'sundown', 'dusk', 'twilight', 'golden hour'],
  weak: ['evening'],
  outline: [
    { arc: [...SUN, 0.23, 0, 180], width: 0.052, weight: 1.2 },
    ...rays,
    // Which way it is going.
    { line: [[0.5, 0.97], [0.5, 0.73]], width: 0.042, part: 'arrow' },
    { line: [[0.41, 0.81], [0.5, 0.72], [0.59, 0.81]], width: 0.042, part: 'arrow' },
    // The sea.
    water(0.34, 0.03, 0.97),
    water(0.21, 0.15, 0.85),
    water(0.09, 0.29, 0.71),
  ],
  motion: [
    { kind: 'shift', part: 'arrow', seconds: 2.4, y: -0.05 },
    { kind: 'bob', part: 'water', seconds: 4, x: 0.03 },
  ],
};
