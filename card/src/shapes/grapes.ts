import type { Piece, Shape } from './shape';

/** Rows of four, three, two and one. */
const bunch = [4, 3, 2, 1].flatMap((count, row) =>
  Array.from({ length: count }, (_, i): Piece => ({
    arc: [0.5 + (i - (count - 1) / 2) * 0.205, 0.62 - row * 0.172, 0.09, 0, 360],
    width: 0.034,
  })),
);

export const grapes: Shape = {
  id: 'grapes',
  label: 'Grapes',
  family: 'home',
  keywords: ['grape', 'grapes', 'grape juice', 'raisins', 'vineyard'],
  outline: [
    ...bunch,
    { line: [[0.5, 0.73], [0.5, 0.86], [0.45, 0.96]], width: 0.038 },
    { line: [[0.51, 0.77], [0.57, 0.88], [0.68, 0.95], [0.84, 0.94], [0.8, 0.82], [0.68, 0.76], [0.51, 0.77]], width: 0.034 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 10 },
};
