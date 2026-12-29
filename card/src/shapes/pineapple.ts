import type { Piece, Shape, XY } from './shape';

const [X, Y, WIDE, HIGH] = [0.5, 0.33, 0.26, 0.3];
/** Slanting lines across the fruit, each ending at its edge. */
const lattice = [1, -1].flatMap((side) =>
  [-0.6, -0.2, 0.2, 0.6].map((off): Piece => {
    const half = Math.sqrt(1 - off * off);
    const at = (along: number): XY => [X + side * WIDE * Math.SQRT1_2 * (along - off), Y + HIGH * Math.SQRT1_2 * (along + off)];
    return { line: [at(-half), at(half)], width: 0.022 };
  }),
);

export const pineapple: Shape = {
  id: 'pineapple',
  label: 'Pineapple',
  family: 'home',
  keywords: ['pineapple', 'pineapples', 'pineapple juice', 'pina colada', 'tropical fruit'],
  outline: [
    { arc: [X, Y, WIDE, 0, 360], ry: HIGH, width: 0.045 },
    ...lattice,
    { line: [[0.36, 0.6], [0.21, 0.73], [0.36, 0.73], [0.27, 0.89], [0.42, 0.82], [0.5, 0.98], [0.58, 0.82], [0.73, 0.89], [0.64, 0.73], [0.79, 0.73], [0.64, 0.6]], width: 0.038 },
    { line: [[0.44, 0.65], [0.5, 0.8], [0.56, 0.65]], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 10 },
};
