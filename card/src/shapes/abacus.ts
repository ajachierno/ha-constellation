import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const BEADS = 6;
/** Each rod has some beads at its left end and the rest at its right. */
const rods = [4, 2, 5, 3].flatMap((left, row): Piece[] => {
  const y = 0.8 - row * 0.2;
  return [
    { line: [[0.06, y], [0.94, y]], width: 0.016 },
    ...Array.from({ length: BEADS }, (_, i): Piece => {
      const x = i < left ? 0.13 + i * 0.09 : 0.87 - (BEADS - 1 - i) * 0.09;
      return { arc: [x, y, 0.034, 0, 360], ry: 0.066, width: 0.028, ...(i === left ? { part: `bead${row + 1}` } : {}) };
    }),
  ];
});

export const abacus: Shape = {
  id: 'abacus',
  label: 'Abacus',
  family: 'data',
  keywords: ['abacus', 'abacuses', 'counting beads', 'counting frame', 'arithmetic', 'accounting', 'accountant', 'accountants', 'bookkeeping', 'bookkeeper'],
  outline: [{ line: rounded(0.04, 0.05, 0.96, 0.95, 0.04), width: 0.05 }, ...rods],
  motion: [
    { kind: 'shift', part: 'bead1', seconds: 3.2, x: -0.08 },
    { kind: 'shift', part: 'bead2', seconds: 4.4, x: -0.08 },
    { kind: 'shift', part: 'bead4', seconds: 3.8, x: -0.08 },
  ],
};
