import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const TURNS = [90, 162, 234, 306, 18];
const at = (radius: number, turn: number) => around(MIDDLE, radius, turn);
const patch = TURNS.map((turn) => at(0.15, turn));

export const soccerBall: Shape = {
  id: 'soccer-ball',
  label: 'Soccer ball',
  family: 'good news',
  keywords: ['soccer', 'soccer ball', 'soccer game', 'soccer practice', 'world cup', 'premier league'],
  outline: [
    { arc: [...MIDDLE, 0.46, 0, 360], width: 0.042 },
    { fill: patch },
    { line: [...patch, patch[0]!], width: 0.028 },
    ...TURNS.flatMap((turn): Piece[] => [
      { line: [at(0.15, turn), at(0.31, turn)], width: 0.028 },
      // A patch going over the edge, and the seam to the next one.
      { fill: [at(0.31, turn), at(0.37, turn + 18), at(0.45, turn + 14), at(0.46, turn), at(0.45, turn - 14), at(0.37, turn - 18)] },
      { line: [at(0.45, turn - 14), at(0.37, turn - 18), at(0.31, turn), at(0.37, turn + 18), at(0.45, turn + 14)], width: 0.024 },
      { line: [at(0.37, turn + 18), at(0.37, turn + 54)], width: 0.024 },
    ]),
  ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { '': 7 } },
};
