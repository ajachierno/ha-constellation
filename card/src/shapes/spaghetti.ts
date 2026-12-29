import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const TIP: XY = [0.47, 0.4];
const LEAN = 58;
/** A point on the fork: `up` from the tips of its tines, `across` from its middle. */
const fork = (up: number, across: number) => around(around(TIP, up, LEAN), across, LEAN - 90);
const tines = [-0.09, -0.03, 0.03, 0.09].map((across): Piece => ({ line: [fork(0.05, across), fork(0.27, across)], width: 0.028 }));
// Loops of pasta, heaped up.
const loops = ([[0.31, 0.2, 0.16], [0.31, 0.2, 0.09], [0.69, 0.2, 0.16], [0.69, 0.2, 0.09], [0.5, 0.2, 0.11]] as const).map(
  ([x, y, radius]): Piece => ({ arc: [x, y, radius, 0, 180], width: 0.03 }),
);

export const spaghetti: Shape = {
  id: 'spaghetti',
  label: 'Spaghetti',
  family: 'home',
  keywords: ['spaghetti', 'pastas', 'pasta night', 'linguine', 'fettuccine', 'spaghetti and meatballs', 'lasagna'],
  outline: [
    // The plate.
    { line: [[0.03, 0.19], [0.97, 0.19]], width: 0.044 },
    { line: [[0.09, 0.19], [0.17, 0.1], [0.28, 0.06], [0.72, 0.06], [0.83, 0.1], [0.91, 0.19]], width: 0.044 },
    ...loops,
    // The pasta wound round the fork.
    { arc: [0.5, 0.31, 0.2, 150, 390], ry: 0.07, width: 0.034 },
    { arc: [0.5, 0.39, 0.17, 150, 390], ry: 0.065, width: 0.034 },
    { arc: [0.5, 0.46, 0.12, 150, 390], ry: 0.05, width: 0.034 },
    // The fork.
    ...tines,
    { line: [fork(0.27, -0.09), fork(0.32, -0.07), fork(0.35, 0), fork(0.32, 0.07), fork(0.27, 0.09)], width: 0.034 },
    { line: [fork(0.35, 0), fork(0.66, 0)], width: 0.046 },
  ],
  motion: { kind: 'sway', seconds: 3, degrees: 28 },
};
