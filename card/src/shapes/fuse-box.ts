import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** Two rows of breakers down the panel, their levers in towards the middle. One has tripped, and its lever is out. */
const breakers = [0.76, 0.6, 0.44, 0.28].flatMap((y, row): Piece[] =>
  [0.45, 0.71].flatMap((x, side): Piece[] => {
    const tripped = row === 1 && side === 1;
    const inner = (side === 0) !== tripped;
    const left = inner ? x + 0.1 : x + 0.02;
    return [
      { line: [[x, y - 0.05], [x, y + 0.05], [x + 0.19, y + 0.05], [x + 0.19, y - 0.05], [x, y - 0.05]], width: 0.026 },
      { fill: [[left, y - 0.03], [left + 0.07, y - 0.03], [left + 0.07, y + 0.03], [left, y + 0.03]], weight: 1.6, part: tripped ? 'tripped' : 'levers' },
    ];
  }),
);
const BOLT: XY[] = [[0.2, 0.68], [0.1, 0.48], [0.17, 0.48], [0.13, 0.32], [0.24, 0.54], [0.17, 0.54], [0.2, 0.68]];

export const fuseBox: Shape = {
  id: 'fuse-box',
  label: 'Breaker panel',
  family: 'tools',
  keywords: ['fuse box', 'fuse boxes', 'breaker box', 'breaker panel', 'circuit breaker', 'circuit breakers', 'tripped breaker', 'breaker tripped', 'electrical panel', 'blown fuse'],
  weak: ['breaker', 'breakers', 'fuse', 'fuses'],
  outline: [
    { line: rounded(0.36, 0.06, 0.98, 0.94, 0.04), width: 0.046 },
    // The door, open to the left.
    { line: [[0.34, 0.92], [0.03, 0.98], [0.03, 0.02], [0.34, 0.08]], width: 0.04 },
    { line: BOLT, width: 0.03, weight: 1.2 },
    ...breakers,
    { line: [[0.48, 0.15], [0.86, 0.15]], width: 0.026 },
  ],
  motion: { kind: 'shift', part: 'tripped', seconds: 2.6, x: -0.075 },
};
