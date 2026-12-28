import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const POINTS = 58;
const [north, south, left, right] = [
  around(MIDDLE, 0.29, POINTS),
  around(MIDDLE, 0.29, POINTS + 180),
  around(MIDDLE, 0.085, POINTS + 90),
  around(MIDDLE, 0.085, POINTS - 90),
];
const ticks = [0, 90, 180, 270].map((angle): Piece => ({
  line: [around(MIDDLE, 0.36, angle), around(MIDDLE, 0.45, angle)],
  width: 0.034,
}));

export const compass: Shape = {
  id: 'compass',
  label: 'Compass',
  family: 'travel',
  keywords: ['compass', 'northeast', 'northwest', 'southeast', 'southwest', 'heading north', 'heading south', 'facing north', 'facing south'],
  outline: [
    { arc: [...MIDDLE, 0.46, 0, 360], width: 0.048 },
    ...ticks,
    { line: [north, left, south, right, north], width: 0.034, part: 'needle' },
    { line: [left, right], width: 0.024, part: 'needle' },
    // The end that points north is solid.
    { fill: [north, left, right], weight: 1.4, part: 'needle' },
  ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { needle: 9 } },
};
