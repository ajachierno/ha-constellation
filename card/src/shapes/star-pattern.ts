import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const STARS: readonly XY[] = [[0.08, 0.86], [0.27, 0.77], [0.38, 0.6], [0.53, 0.46], [0.5, 0.2], [0.82, 0.13], [0.91, 0.41]];
/** The line from one star to another, short of both. */
const join = (from: number, to: number): Piece => {
  const [[ax, ay], [bx, by]] = [STARS[from]!, STARS[to]!];
  const gap = 0.07 / Math.hypot(bx - ax, by - ay);
  return { line: [[ax + (bx - ax) * gap, ay + (by - ay) * gap], [bx - (bx - ax) * gap, by - (by - ay) * gap]], width: 0.022 };
};
const star = (at: XY, i: number): Piece => ({
  fill: Array.from({ length: 10 }, (_, k) => around(at, k % 2 ? 0.032 : 0.07, 90 + k * 36)),
  weight: 1.8,
  part: `star${(i % 3) + 1}`,
});

export const starPattern: Shape = {
  id: 'star-pattern',
  label: 'Star pattern',
  family: 'data',
  keywords: ['big dipper', 'little dipper', 'ursa major', 'ursa minor', 'north star', 'polaris', 'cassiopeia', 'star map', 'star chart', 'connect the stars'],
  outline: [...STARS.map(star), join(0, 1), join(1, 2), join(2, 3), join(3, 4), join(4, 5), join(5, 6), join(6, 3)],
  motion: { kind: 'signal', parts: ['star1', 'star2', 'star3'], seconds: 2.7, low: 0.35 },
};
