import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.35, 0.34];
const blades = [90, 210, 330].map((turn): Piece => ({
  line: [around(HUB, 0.03, turn - 40), around(HUB, 0.12, turn - 24), around(HUB, 0.175, turn - 8), around(HUB, 0.175, turn + 22), around(HUB, 0.1, turn + 26), around(HUB, 0.03, turn + 40)],
  width: 0.03,
  part: 'fan',
}));
const FLAKE: XY = [0.17, 0.84];
const flake = [30, 90, 150].map((turn): Piece => ({ line: [around(FLAKE, 0.125, turn), around(FLAKE, 0.125, turn + 180)], width: 0.03, part: 'cold' }));

export const heatPump: Shape = {
  id: 'heat-pump',
  label: 'Heat pump',
  family: 'home',
  keywords: ['heat pump', 'heat pumps', 'heat pump is running', 'heat pump is on', 'heat pump is off', 'outdoor unit', 'condenser unit', 'auxiliary heat', 'emergency heat', 'defrost cycle', 'defrost mode'],
  outline: [
    // The unit outside: its fan, the slats beside it and its feet.
    { line: rounded(0.04, 0.08, 0.96, 0.62, 0.05), width: 0.046 },
    { arc: [...HUB, 0.215, 0, 360], width: 0.038 },
    ...blades,
    { fill: disc(...HUB, 0.03), part: 'fan' },
    ...[0.22, 0.3, 0.38, 0.46].map((y): Piece => ({ line: [[0.68, y], [0.86, y]], width: 0.028 })),
    { line: [[0.16, 0.08], [0.16, 0.03]], width: 0.05 },
    { line: [[0.84, 0.08], [0.84, 0.03]], width: 0.05 },
    // Cold to one side and heat to the other, with an arrow each way.
    ...flake,
    { line: [[0.84, 0.98], [0.9, 0.88], [0.925, 0.8], [0.9, 0.74], [0.84, 0.71], [0.78, 0.74], [0.755, 0.8], [0.78, 0.87], [0.81, 0.85], [0.84, 0.98]], width: 0.034, weight: 1.2, part: 'hot' },
    { line: [[0.38, 0.9], [0.63, 0.9]], width: 0.034, part: 'hot' },
    { line: [[0.57, 0.96], [0.63, 0.9], [0.57, 0.84]], width: 0.034, part: 'hot' },
    { line: [[0.63, 0.76], [0.38, 0.76]], width: 0.034, part: 'cold' },
    { line: [[0.44, 0.82], [0.38, 0.76], [0.44, 0.7]], width: 0.034, part: 'cold' },
  ],
  motion: [
    { kind: 'hands', pivot: HUB, turns: { fan: 1.8 } },
    { kind: 'signal', parts: ['hot', 'cold'], seconds: 3, low: 0.3 },
  ],
};
