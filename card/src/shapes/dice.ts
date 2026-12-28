import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const NEAR: XY = [0.5, 0.5];
const EDGE = 0.46;
/** The six corners round the outside, from the upper right. */
const corner = (i: number) => around(NEAR, EDGE, 30 + i * 60);

/** Spots on one face, which runs out from the near corner along two edges. Each spot is a share of both. */
const spots = (a: number, b: number, places: readonly XY[]): Piece[] => {
  const [ax, ay] = around([0, 0], EDGE, a);
  const [bx, by] = around([0, 0], EDGE, b);
  return places.map(([u, v]) => ({
    fill: disc(0, 0, 0.115).map(([x, y]): XY => [NEAR[0] + (u + x) * ax + (v + y) * bx, NEAR[1] + (u + x) * ay + (v + y) * by]),
    weight: 1.2,
  }));
};

export const dice: Shape = {
  id: 'dice',
  label: 'Dice',
  family: 'home',
  keywords: ['dice', 'roll a die', 'board game', 'board games', 'game night', 'monopoly', 'yahtzee', 'random number'],
  outline: [
    { line: [0, 1, 2, 3, 4, 5, 6].map(corner), width: 0.045, weight: 1.2 },
    ...[0, 2, 4].map((i): Piece => ({ line: [NEAR, corner(i)], width: 0.036 })),
    // One on top, two on the left and three on the right.
    ...spots(30, 150, [[0.5, 0.5]]),
    ...spots(150, 270, [[0.27, 0.27], [0.73, 0.73]]),
    ...spots(30, 270, [[0.23, 0.77], [0.5, 0.5], [0.77, 0.23]]),
  ],
  motion: { kind: 'flip', seconds: 3.6 },
};
