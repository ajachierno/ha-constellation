import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const [COLUMNS, ROWS] = [5, 4];
/** A place on the cloth, counted in squares from its top corner at the pole. */
const on = (column: number, row: number): XY => [
  0.15 + column * 0.16,
  0.86 - row * 0.135 + 0.045 * Math.sin((column / COLUMNS) * Math.PI * 2),
];
const edge = (row: number): XY[] => Array.from({ length: 21 }, (_, i): XY => on((i * COLUMNS) / 20, row));
const squares = Array.from({ length: COLUMNS * ROWS }, (_, i) => [i % COLUMNS, Math.floor(i / COLUMNS)] as const)
  .filter(([column, row]) => (column + row) % 2 === 0)
  .map(([column, row]): Piece => ({
    fill: [on(column, row), on(column + 0.5, row), on(column + 1, row), on(column + 1, row + 1), on(column + 0.5, row + 1), on(column, row + 1)],
    weight: 0.8,
  }));

export const racingFlag: Shape = {
  id: 'racing-flag',
  label: 'Racing flag',
  family: 'good news',
  keywords: ['racing', 'checkered flag', 'chequered flag', 'grand prix', 'formula one', 'nascar', 'race car', 'race cars', 'car race', 'pole position', 'pit stop'],
  outline: [
    { line: [[0.12, 0.03], [0.12, 0.92]], width: 0.05 },
    { fill: disc(0.12, 0.945, 0.04), weight: 1.6 },
    { line: [...edge(0), ...edge(ROWS).reverse(), on(0, 0)], width: 0.035 },
    ...squares,
  ],
  motion: [
    { kind: 'rock', seconds: 2.4, degrees: 7 },
    { kind: 'sway', seconds: 3.4, degrees: 20 },
  ],
};
