import type { Piece, Shape } from './shape';

const teeth = [0.56, 0.44, 0.32, 0.2].flatMap((y, row) => (row % 2 ? [0.3, 0.42, 0.54] : [0.36, 0.48]).map((x): Piece => ({
  line: [[x - 0.028, y], [x, y - 0.04], [x + 0.028, y]],
  width: 0.026,
})));

export const grater: Shape = {
  id: 'grater',
  label: 'Cheese grater',
  family: 'home',
  keywords: ['grater', 'graters', 'cheese grater', 'box grater', 'grated', 'grated cheese', 'grate the cheese', 'shredded cheese', 'lemon zest'],
  outline: [
    // The handle over the top.
    { line: [[0.36, 0.76], [0.37, 0.9], [0.42, 0.96], [0.61, 0.96], [0.66, 0.9], [0.67, 0.76]], width: 0.046 },
    // The front, then the side that falls away to the right.
    { line: [[0.28, 0.74], [0.16, 0.05], [0.66, 0.05], [0.58, 0.74], [0.28, 0.74]], width: 0.045 },
    { line: [[0.58, 0.74], [0.73, 0.76], [0.88, 0.16], [0.66, 0.05]], width: 0.04 },
    { line: [[0.28, 0.74], [0.42, 0.77], [0.73, 0.76]], width: 0.03 },
    ...teeth,
    { line: [[0.68, 0.58], [0.72, 0.6]], width: 0.026 },
    { line: [[0.7, 0.43], [0.76, 0.46]], width: 0.026 },
    { line: [[0.72, 0.28], [0.8, 0.32]], width: 0.026 },
  ],
  motion: { kind: 'bob', seconds: 1.5, y: 0.022 },
};
