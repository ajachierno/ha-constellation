import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.74];
const seeds = ([[0.3, 0.62], [0.43, 0.57], [0.57, 0.57], [0.7, 0.62], [0.38, 0.44], [0.5, 0.4], [0.62, 0.44]] as const).map(
  ([x, y]): Piece => ({ line: [[x, y + 0.022], [x, y - 0.022]], width: 0.032, weight: 1.5 }),
);

export const watermelon: Shape = {
  id: 'watermelon',
  label: 'Watermelon',
  family: 'home',
  keywords: ['watermelon', 'watermelons', 'melon', 'melons'],
  outline: [
    { line: [[0.04, 0.74], [0.96, 0.74]], width: 0.042 },
    { arc: [...MIDDLE, 0.46, 180, 360], ry: 0.56, width: 0.048 },
    { arc: [...MIDDLE, 0.375, 180, 360], ry: 0.465, width: 0.026 },
    ...seeds,
 ],
  motion: { kind: 'rock', seconds: 3, degrees: 13 },
};
