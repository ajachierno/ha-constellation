import { around, disc, mirrored } from './draw';
import type { Shape, XY } from './shape';

const round = (centre: XY, radius: number, from: number, to: number): XY[] =>
  Array.from({ length: 11 }, (_, i) => around(centre, radius, from + ((to - from) * i) / 10));

export const gingerbread: Shape = {
  id: 'gingerbread',
  label: 'Gingerbread man',
  family: 'good news',
  keywords: ['gingerbread', 'gingerbread man', 'gingerbread men', 'gingerbread house', 'gingerbread houses', 'gingerbread cookies'],
  outline: [
    { arc: [0.5, 0.79, 0.18, -52, 232], width: 0.045 },
    // An arm, a side and a leg, and the same on the other side.
    ...mirrored(
      [[0.611, 0.648], ...round([0.85, 0.55], 0.095, 80, -100), [0.67, 0.42], [0.68, 0.34], ...round([0.735, 0.13], 0.1, 15, -160), [0.5, 0.25]],
      { width: 0.045 },
    ),
    { fill: disc(0.43, 0.82, 0.026), weight: 2.2 },
    { fill: disc(0.57, 0.82, 0.026), weight: 2.2 },
    { arc: [0.5, 0.77, 0.08, 205, 335], width: 0.026, weight: 1.3 },
    { fill: disc(0.5, 0.52, 0.028), weight: 2.2 },
    { fill: disc(0.5, 0.39, 0.028), weight: 2.2 },
    // Icing at the wrists and the ankles.
    ...mirrored([[0.78, 0.63], [0.81, 0.59], [0.77, 0.55], [0.81, 0.51], [0.77, 0.47]], { width: 0.024 }),
    ...mirrored([[0.62, 0.17], [0.665, 0.21], [0.695, 0.17], [0.74, 0.21], [0.79, 0.18]], { width: 0.024 }),
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 9 },
};
