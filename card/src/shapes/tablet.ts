import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The middle of the dial, in the tile at the top right. */
const DIAL: XY = [0.77, 0.58];

/** A dashboard: a wide tile with a bar chart and a dial over a row of three plain ones. */
const tiles: Piece[][] = [
  [
    { line: rounded(0.1, 0.52, 0.59, 0.75, 0.02), width: 0.018 },
    ...[0.05, 0.1, 0.07, 0.14, 0.11].map((high, i): Piece => ({ line: [[0.18 + i * 0.083, 0.55], [0.18 + i * 0.083, 0.55 + high]], width: 0.04, weight: 1.4 })),
  ],
  [
    { line: rounded(0.64, 0.52, 0.9, 0.75, 0.02), width: 0.018 },
    { arc: [...DIAL, 0.09, 180, 0], width: 0.026, weight: 1.3 },
    { line: [DIAL, around(DIAL, 0.075, 55)], width: 0.02, weight: 1.4 },
  ],
  ...[0.68, 0.39, 0.1].map((x): Piece[] => [{ fill: [[x, 0.25], [x + 0.22, 0.25], [x + 0.22, 0.47], [x, 0.47]], weight: 0.9 }]),
];
const names = tiles.map((_, i) => `tile${i + 1}`);

export const tablet: Shape = {
  id: 'tablet',
  label: 'Tablet',
  family: 'home',
  keywords: ['tablet', 'tablets', 'kiosk', 'wall tablet', 'dashboard', 'dashboards'],
  outline: [
    { line: rounded(0.02, 0.17, 0.98, 0.83, 0.05), width: 0.045, weight: 1.2 },
    ...tiles.flatMap((pieces, i) => pieces.map((piece): Piece => ({ ...piece, part: names[i]! }))),
  ],
  // Round the dashboard, a tile at a time.
  motion: { kind: 'signal', parts: names, seconds: 4, low: 0.35 },
};
