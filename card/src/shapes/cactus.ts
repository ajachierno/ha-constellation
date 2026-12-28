import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const turn = (centre: XY, radius: number, from: number, to: number): XY[] =>
  Array.from({ length: 9 }, (_, i) => around(centre, radius, from + ((to - from) * i) / 8));
/** One arm as it leaves the trunk's left side, `up` from the lower of the two. */
const arm = (up: number): XY[] => [
  [0.39, 0.32 + up],
  ...turn([0.25, 0.44 + up], 0.12, 270, 180),
  ...turn([0.19, 0.64 + up], 0.06, 180, 0),
  ...turn([0.29, 0.48 + up], 0.04, 180, 270),
  [0.39, 0.44 + up],
];
const other = (line: readonly XY[]): XY[] => line.map(([x, y]) => [1 - x, y]);
const spines = ([[0.5, 0.8], [0.45, 0.66], [0.55, 0.62], [0.47, 0.48], [0.54, 0.34], [0.46, 0.22]] as const).map(
  ([x, y]): Piece => ({ line: [[x, y - 0.025], [x, y + 0.025]], width: 0.022, weight: 1.4 }),
);

export const cactus: Shape = {
  id: 'cactus',
  label: 'Cactus',
  family: 'home',
  keywords: ['cactus', 'cacti', 'cactuses', 'succulent', 'succulents', 'the desert'],
  outline: [
    { line: [[0.39, 0.05], ...arm(0), ...turn([0.5, 0.85], 0.11, 180, 90)], width: 0.044 },
    { line: [[0.61, 0.05], ...other(arm(0.1)), ...turn([0.5, 0.85], 0.11, 0, 90)], width: 0.044 },
    ...spines,
    { line: [[0.12, 0.05], [0.88, 0.05]], width: 0.038 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 30 },
};
