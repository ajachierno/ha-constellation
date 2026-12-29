import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.6];
/** A long thin blade, widest near the hub. */
const blade = (turn: number): Piece => ({
  line: [around(HUB, 0.05, turn), around(HUB, 0.13, turn + 20), around(HUB, 0.385, turn), around(HUB, 0.05, turn)],
  width: 0.032,
  part: 'blades',
});

export const windTurbine: Shape = {
  id: 'wind-turbine',
  label: 'Wind turbine',
  family: 'home',
  keywords: ['wind turbine', 'wind turbines', 'wind farm', 'wind farms', 'wind power', 'wind energy', 'renewable energy', 'renewables', 'clean energy', 'green energy'],
  outline: [
    ...[90, 210, 330].map(blade),
    { arc: [...HUB, 0.045, 0, 360], width: 0.032 },
    { fill: disc(...HUB, 0.022), weight: 2 },
    // The mast, on its hill.
    { line: [[0.485, 0.55], [0.465, 0.1]], width: 0.028 },
    { line: [[0.515, 0.55], [0.535, 0.1]], width: 0.028 },
    { arc: [0.5, 0.03, 0.42, 0, 180], ry: 0.08, width: 0.04 },
  ],
  motion: { kind: 'hands', pivot: HUB, turns: { blades: 5 } },
};
