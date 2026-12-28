import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The hinge at the left end of both sticks, and how far open the arm is drawn. */
const HINGE: XY = [0.06, 0.65];
const OPEN = 14;
const [LONG, THICK] = [0.88, 0.11];

/** A striped stick, turned about the hinge, whose lower edge is `up` from it. */
function stick(up: number, turn: number, part: string): Piece[] {
  const at = (x: number, y: number): XY => {
    const [cos, sin] = around([0, 0], 1, turn);
    return [HINGE[0] + x * cos - y * sin, HINGE[1] + x * sin + y * cos];
  };
  const [low, high] = [up, up + THICK];
  return [
    { line: [at(0, low), at(LONG, low), at(LONG, high), at(0, high), at(0, low)], width: 0.022, part },
    ...[0.1, 0.32, 0.54, 0.76].map((x): Piece => ({ fill: [at(x - 0.06, low), at(x + 0.05, low), at(x + 0.11, high), at(x, high)], weight: 1.6, part })),
  ];
}

export const clapperboard: Shape = {
  id: 'clapperboard',
  label: 'Clapperboard',
  family: 'media',
  keywords: ['filming', 'home movie', 'home movies'],
  weak: ['film', 'filmed'],
  outline: [
    ...stick(-0.12, 0, 'board'),
    ...stick(0.01, OPEN, 'arm'),
    { line: [[0.06, 0.53], [0.06, 0.04], [0.94, 0.04], [0.94, 0.53]], width: 0.04 },
    // The boxes that are written in.
    { line: [[0.07, 0.3], [0.93, 0.3]], width: 0.025 },
    { line: [[0.38, 0.29], [0.38, 0.05]], width: 0.025 },
    { line: [[0.66, 0.29], [0.66, 0.05]], width: 0.025 },
  ],
  motion: {
    kind: 'acts',
    seconds: 3.2,
    acts: { arm: { turn: [[0.6, 0], [0.85, -OPEN], [1.5, -OPEN], [2.4, 0]], pivot: HINGE } },
  },
};
