import { mirrored } from './draw';
import type { Act, Marks } from './marks';
import type { Shape, XY } from './shape';

const LOOP = 4.4;
const START: XY = [0.29, 0.5];
const TURN: XY = [0.44, 0.35];
const END: XY = [0.72, 0.68];
/** One stroke of the tick, drawn from its start. */
const stroke = (from: number, to: number, pivot: XY): Act => {
  const size: Marks = [[from, 0.02], [to, 1], [3.7, 1], [LOOP - 0.05, 0.02]];
  return { wide: size, high: size, glow: [[from, 0], [from + 0.2, 1], [3.7, 1], [4.2, 0]], pivot };
};
/** Once, as the tick is done. */
const swell: Marks = [[1.3, 1], [1.6, 1.07], [2.1, 1]];

export const shield: Shape = {
  id: 'shield',
  label: 'Shield',
  family: 'tools',
  keywords: ['vpn', 'two-factor', '2fa', 'authenticator', 'firewall'],
  weak: ['protected'],
  outline: [
    ...mirrored([[0.5, 0.97], [0.4, 0.9], [0.27, 0.86], [0.1, 0.85], [0.1, 0.52], [0.14, 0.36], [0.23, 0.22], [0.35, 0.11], [0.5, 0.03]], { width: 0.055, part: 'shield' }),
    { line: [START, TURN], width: 0.075, weight: 1.6, part: 'down' },
    { line: [TURN, END], width: 0.075, weight: 1.6, part: 'up' },
  ],
  motion: {
    kind: 'acts',
    seconds: LOOP,
    acts: { shield: { wide: swell, high: swell }, down: stroke(0.2, 0.7, START), up: stroke(0.65, 1.35, TURN) },
  },
};
