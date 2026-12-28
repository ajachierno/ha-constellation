import { around } from './draw';
import type { Shape, XY } from './shape';

const [LOW, HIGH, MIDDLE] = [0.06, 0.75, 0.405];
const KNOB = 0.105;
/** Part of a circle, as points. */
const bend = (centre: XY, from: number, to: number): XY[] =>
  Array.from({ length: 15 }, (_, i) => around(centre, KNOB, from + ((to - from) * i) / 14));

/** Knobs on the top and right, and hollows of the same size in the bottom and left. */
const piece: XY[] = [
  [LOW, HIGH],
  ...bend([MIDDLE, HIGH + 0.085], 235, -55),
  [HIGH, HIGH],
  ...bend([HIGH + 0.085, MIDDLE], 145, -145),
  [HIGH, LOW],
  ...bend([MIDDLE, LOW + 0.085], -55, 235),
  [LOW, LOW],
  ...bend([LOW + 0.085, MIDDLE], -145, 145),
  [LOW, HIGH],
];

export const puzzle: Shape = {
  id: 'puzzle',
  label: 'Puzzle piece',
  family: 'home',
  keywords: ['puzzle', 'puzzles', 'puzzle piece', 'jigsaw', 'jigsaw puzzle', 'crossword', 'sudoku', 'riddle', 'riddles'],
  outline: [{ line: piece, width: 0.05 }],
  motion: { kind: 'rock', seconds: 3.2, degrees: 14 },
};
