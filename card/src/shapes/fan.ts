import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.5];
/** One blade, from the hub out: a long paddle, not a propeller's. */
const blade = (turn: number): XY[] =>
  ([[0.1, -24], [0.2, -19], [0.46, -11], [0.48, 0], [0.46, 11], [0.2, 19], [0.1, 24], [0.1, -24]] as const).map(([out, off]) => around(HUB, out, turn + off));

export const fan: Shape = {
  id: 'fan',
  label: 'Ceiling fan',
  family: 'home',
  keywords: ['ceiling fan', 'ceiling fans', 'fan speed', 'fan is on', 'fan is off', 'fan is now on', 'fan is now off'],
  // By itself it is as often a person, and "fans are on" is a crowd on its feet.
  weak: ['fan'],
  // From below.
  outline: [
    ...[45, 135, 225, 315].flatMap((turn): Piece[] => [
      { line: blade(turn), width: 0.032, part: 'blades' },
      { fill: blade(turn), weight: 0.25, part: 'blades' },
    ]),
    { arc: [...HUB, 0.1, 0, 360], width: 0.035, weight: 1.2 },
    { fill: disc(0.5, 0.5, 0.05), weight: 2 },
  ],
  motion: { kind: 'hands', pivot: HUB, turns: { blades: 2.6 } },
};
