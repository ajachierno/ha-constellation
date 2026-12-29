import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const DIAL: XY = [0.35, 0.36];
/** The pipes under it, each with its nut. */
const pipes = [0.27, 0.42, 0.58, 0.73].flatMap((x): Piece[] => [
  { line: [[x, 0.22], [x, 0.02]], width: 0.042 },
  { line: [[x - 0.045, 0.12], [x + 0.045, 0.12]], width: 0.044 },
]);

export const boiler: Shape = {
  id: 'boiler',
  label: 'Boiler',
  family: 'home',
  keywords: ['boiler', 'boilers', 'combi boiler', 'gas boiler', 'boiler pressure', 'boiler room', 'boiler is on', 'boiler is off', 'boiler service', 'boiler repair', 'steam boiler'],
  outline: [
    // On the wall: the case, and the panel along its foot.
    { line: rounded(0.14, 0.22, 0.86, 0.98, 0.05), width: 0.046 },
    { line: [[0.14, 0.49], [0.86, 0.49]], width: 0.03 },
    // The pressure, and the knobs.
    { arc: [...DIAL, 0.085, 0, 360], width: 0.032 },
    { line: [DIAL, around(DIAL, 0.06, 50)], width: 0.026, part: 'needle' },
    { fill: disc(0.58, 0.36, 0.035), weight: 1.4 },
    { fill: disc(0.72, 0.36, 0.035), weight: 1.4 },
    // Its flame.
    { line: [[0.5, 0.92], [0.58, 0.82], [0.63, 0.73], [0.62, 0.64], [0.57, 0.585], [0.5, 0.565], [0.43, 0.585], [0.38, 0.64], [0.375, 0.72], [0.41, 0.79], [0.45, 0.76], [0.5, 0.92]], width: 0.036, weight: 1.3, part: 'flame' },
    { line: [[0.5, 0.71], [0.545, 0.65], [0.5, 0.61], [0.455, 0.65], [0.5, 0.71]], width: 0.022, part: 'flame' },
    ...pipes,
  ],
  motion: { kind: 'pulse', part: 'flame', centre: [0.5, 0.57], seconds: 1.5, amount: 0.12 },
};
