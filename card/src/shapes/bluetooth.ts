import type { Piece, Shape, XY } from './shape';

const MIDDLE = 0.33;
/** The left half of a molar, from the dip in its crown down round one root to where the two part. */
const half: XY[] = [
  ...([[0.33, 0.85], [0.26, 0.9], [0.17, 0.92], [0.09, 0.88], [0.045, 0.8], [0.04, 0.69], [0.07, 0.56], [0.11, 0.44]] as const),
  ...([[0.12, 0.3], [0.14, 0.16], [0.18, 0.08], [0.23, 0.1], [0.25, 0.22], [0.28, 0.33], [0.33, 0.37]] as const),
];

export const bluetooth: Shape = {
  id: 'bluetooth',
  label: 'Bluetooth',
  family: 'home',
  keywords: ['bluetooth', 'ble'],
  // Not "paired" too: the two would call it between them, and other things are paired as well.
  weak: ['pairing'],
  // A tooth with a signal, and not the mark of the standard.
  outline: [
    { line: [...half, ...[...half].reverse().slice(1).map(([x, y]): XY => [2 * MIDDLE - x, y])], width: 0.055 },
    { line: [[0.13, 0.75], [0.15, 0.81], [0.2, 0.83]], width: 0.025 },
    ...[0.13, 0.26].map((radius, i): Piece => ({ arc: [0.66, 0.6, radius, -42, 42], width: 0.045, weight: 1.4, part: `arc${i + 1}` })),
  ],
  motion: { kind: 'signal', parts: ['arc1', 'arc2'], seconds: 2, low: 0.12 },
};
