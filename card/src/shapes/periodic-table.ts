import type { Piece, Shape, XY } from './shape';

const CELL = 0.132;
const LEFT = 0.038;
const BASE = 0.3;
/** How many cells stand in each column. */
const HIGH = [4, 3, 2, 2, 2, 3, 4];
const at = (column: number, row: number): XY => [LEFT + column * CELL, BASE + row * CELL];
/** A cell that is lit. */
const lit = (column: number, row: number, part: string): Piece => {
  const [x, y] = at(column, row);
  return {
    fill: [[x + 0.032, y + 0.032], [x + CELL - 0.032, y + 0.032], [x + CELL - 0.032, y + CELL - 0.032], [x + 0.032, y + CELL - 0.032]],
    weight: 1.3,
    part,
  };
};

export const periodicTable: Shape = {
  id: 'periodic-table',
  label: 'Periodic table',
  family: 'data',
  keywords: ['periodic table', 'chemical element', 'chemical elements', 'noble gas', 'noble gases', 'hydrogen', 'atomic number', 'atomic weight'],
  outline: [
    // The sides of the columns, each as high as the taller of the two it parts.
    ...Array.from({ length: 8 }, (_, i): Piece => ({
      line: [at(i, 0), at(i, Math.max(HIGH[i - 1] ?? 0, HIGH[i] ?? 0))],
      width: 0.028,
    })),
    ...[0, 1, 2].map((row): Piece => ({ line: [at(0, row), at(7, row)], width: 0.028 })),
    { line: [at(0, 3), at(2, 3)], width: 0.028 },
    { line: [at(5, 3), at(7, 3)], width: 0.028 },
    { line: [at(0, 4), at(1, 4)], width: 0.028 },
    { line: [at(6, 4), at(7, 4)], width: 0.028 },
    // The row that is kept apart below.
    { line: [at(1.5, -1.45), at(6.5, -1.45), at(6.5, -0.45), at(1.5, -0.45), at(1.5, -1.45)], width: 0.028 },
    ...[2.5, 3.5, 4.5, 5.5].map((column): Piece => ({ line: [at(column, -1.45), at(column, -0.45)], width: 0.028 })),
    lit(0, 3, 'one'),
    lit(3, 1, 'two'),
    lit(6, 2, 'three'),
    lit(4.5, -1.45, 'four'),
  ],
  motion: { kind: 'signal', parts: ['one', 'two', 'three', 'four'], seconds: 3.2, low: 0.15 },
};
