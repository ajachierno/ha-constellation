import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HEAD: XY = [0.32, 0.66];
/** A petal pointing outwards at `turn` degrees. */
const petal = (turn: number): Piece => ({
  line: [[0.09, 0], [0.16, 24], [0.24, 17], [0.27, 0], [0.24, -17], [0.16, -24], [0.09, 0]].map(([r, a]) => around(HEAD, r!, turn + a!)),
  width: 0.028,
});
/** A grain with short spikes. */
const grain = (centre: XY, radius: number, part: string): Piece[] => [
  { arc: [...centre, radius, 0, 360], width: 0.024, part },
  ...[30, 90, 150, 210, 270, 330].map((turn): Piece => ({
    line: [around(centre, radius, turn), around(centre, radius + 0.03, turn)],
    width: 0.018,
    part,
  })),
];

/** A flower giving off grains of pollen. */
export const pollen: Shape = {
  id: 'pollen',
  label: 'Pollen',
  family: 'weather',
  keywords: ['pollen', 'pollen count', 'pollen counts', 'pollen level', 'pollen levels', 'pollen forecast', 'pollen season', 'tree pollen', 'grass pollen', 'ragweed', 'hay fever', 'seasonal allergies', 'allergy season'],
  outline: [
    ...[0, 60, 120, 180, 240, 300].map((turn) => petal(turn + 30)),
    { fill: disc(HEAD[0], HEAD[1], 0.06) },
    { line: [[0.32, 0.38], [0.33, 0.2], [0.36, 0.04]], width: 0.042 },
    { line: [[0.34, 0.14], [0.2, 0.26], [0.1, 0.24], [0.18, 0.13], [0.34, 0.14]], width: 0.03 },
    ...grain([0.74, 0.83], 0.065, 'grains1'),
    ...grain([0.87, 0.56], 0.055, 'grains2'),
    ...grain([0.65, 0.42], 0.05, 'grains1'),
    ...grain([0.83, 0.24], 0.065, 'grains2'),
  ],
  motion: [
    { kind: 'bob', part: 'grains1', seconds: 3.4, y: 0.035 },
    { kind: 'bob', part: 'grains2', seconds: 4, y: -0.035 },
  ],
};
