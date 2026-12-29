import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.61];
/** A place on a sail: `out` along its arm and `off` to one side of it. */
const at = (turn: number, out: number, off: number): XY => {
  const [x, y] = around(HUB, out, turn);
  return around([x, y], off, turn + 90);
};
const sail = (turn: number): Piece[] => [
  { line: [HUB, at(turn, 0.37, 0)], width: 0.034, part: 'sails' },
  { line: [at(turn, 0.12, 0), at(turn, 0.12, 0.1), at(turn, 0.36, 0.1), at(turn, 0.36, 0)], width: 0.026, part: 'sails' },
  ...[0.2, 0.28].map((out): Piece => ({ line: [at(turn, out, 0), at(turn, out, 0.1)], width: 0.02, part: 'sails' })),
];

export const windmill: Shape = {
  id: 'windmill',
  label: 'Windmill',
  family: 'travel',
  keywords: ['windmill', 'windmills', 'netherlands', 'holland', 'amsterdam', 'dutch'],
  except: ['dutch oven', 'dutch ovens'],
  outline: [
    ...[30, 120, 210, 300].flatMap(sail),
    { fill: disc(...HUB, 0.035), weight: 2 },
    { line: [[0.4, 0.66], [0.27, 0.04]], width: 0.042 },
    { line: [[0.6, 0.66], [0.73, 0.04]], width: 0.042 },
    { arc: [0.5, 0.66, 0.1, 0, 180], width: 0.038 },
    { line: [[0.16, 0.04], [0.84, 0.04]], width: 0.042 },
    { line: [[0.44, 0.04], [0.44, 0.16], [0.5, 0.2], [0.56, 0.16], [0.56, 0.04]], width: 0.03 },
  ],
  motion: { kind: 'hands', pivot: HUB, turns: { sails: 7 } },
};
