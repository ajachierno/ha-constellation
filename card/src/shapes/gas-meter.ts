import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const DIALS: XY[] = [[0.28, 0.51], [0.5, 0.51], [0.72, 0.51]];
const dials = DIALS.flatMap((centre, i): Piece[] => [
  { arc: [...centre, 0.08, 0, 360], width: 0.03 },
  { line: [centre, around(centre, 0.055, 90 - i * 70)], width: 0.026, weight: 1.4, part: `needle${i + 1}` },
]);
/** The pipe in and the pipe out, each with its nut. */
const pipes = [0.27, 0.73].flatMap((x): Piece[] => [
  { line: [[x - 0.05, 0.68], [x - 0.05, 0.97]], width: 0.038 },
  { line: [[x + 0.05, 0.68], [x + 0.05, 0.97]], width: 0.038 },
  { line: [[x - 0.1, 0.8], [x + 0.1, 0.8]], width: 0.05 },
]);

export const gasMeter: Shape = {
  id: 'gas-meter',
  label: 'Gas meter',
  family: 'data',
  keywords: ['gas meter', 'gas meters', 'gas usage', 'gas bill', 'gas bills', 'natural gas', 'gas line', 'gas leak', 'cubic feet of gas', 'therms'],
  outline: [
    { line: rounded(0.08, 0.03, 0.92, 0.68, 0.12), width: 0.046 },
    ...pipes,
    ...dials,
    // A flame, for what it counts.
    { line: [[0.5, 0.38], [0.56, 0.29], [0.585, 0.22], [0.565, 0.15], [0.5, 0.115], [0.435, 0.15], [0.415, 0.22], [0.445, 0.28], [0.47, 0.26], [0.5, 0.38]], width: 0.034, weight: 1.3, part: 'flame' },
  ],
  motion: [
    { kind: 'hands', pivot: DIALS[0]!, pivots: { needle2: DIALS[1]!, needle3: DIALS[2]! }, turns: { needle1: 9, needle2: 5, needle3: 2.4 } },
    { kind: 'pulse', part: 'flame', centre: [0.5, 0.12], seconds: 1.6, amount: 0.1 },
  ],
};
