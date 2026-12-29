import type { Piece, Shape, XY } from './shape';

const seeds = ([[0.22, 0.68, 1], [0.32, 0.8, -1], [0.45, 0.86, 1], [0.6, 0.85, -1], [0.72, 0.77, 1], [0.79, 0.65, -1], [0.27, 0.57, -1], [0.42, 0.53, 1], [0.58, 0.54, -1], [0.7, 0.57, 1]] as const).map(
  ([x, y, lean]): Piece => ({ line: [[x - 0.02, y - 0.012 * lean], [x + 0.02, y + 0.012 * lean]], width: 0.026 }),
);
/** The front edge of a half, from the left side round to the right. */
const front = (y: number, ripple = 0): XY[] =>
  Array.from({ length: 41 }, (_, i): XY => {
    const angle = Math.PI * (1 + i / 40);
    return [0.5 + 0.44 * Math.cos(angle), y + 0.24 * Math.sin(angle) + ripple * Math.sin((i / 40) * Math.PI * 9)];
  });

export const bagel: Shape = {
  id: 'bagel',
  label: 'Bagel',
  family: 'home',
  keywords: ['bagels', 'bagel', 'everything bagel', 'toasted bagel', 'bagel shop', 'cream cheese', 'bagel with cream cheese', 'bagels and lox', 'dozen bagels'],
  outline: [
    { arc: [0.5, 0.68, 0.44, 0, 360], ry: 0.25, width: 0.044 },
    { arc: [0.5, 0.71, 0.13, 0, 360], ry: 0.065, width: 0.038 },
    ...seeds,
    // The filling, then the lower half.
    { line: front(0.53, 0.022), width: 0.034 },
    { line: [[0.06, 0.68], ...front(0.45), [0.94, 0.68]], width: 0.04 },
    { line: [[0.06, 0.45], ...front(0.32), [0.94, 0.45]], width: 0.044 },
  ],
  motion: { kind: 'bob', seconds: 3, y: 0.03 },
};
