import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

const heap = ([[0.25, 0.6, 0.085, 60, 250], [0.37, 0.68, 0.09, 40, 190], [0.52, 0.72, 0.09, 10, 165], [0.65, 0.67, 0.085, -10, 130], [0.76, 0.6, 0.08, -70, 110]] as const).map(
  (arc): Piece => ({ arc, width: 0.036 }),
);
/** Pieces that have just popped: three lobes each. */
const popped = ([[0.3, 0.87], [0.54, 0.91], [0.76, 0.84]] as const).flatMap(([x, y], i): Piece[] =>
  [90, 210, 330].map((turn): Piece => ({
    arc: [x + 0.028 * Math.cos((turn * Math.PI) / 180), y + 0.028 * Math.sin((turn * Math.PI) / 180), 0.032, turn - 110, turn + 110],
    width: 0.022,
    part: `pop${i + 1}`,
  })),
);

export const popcorn: Shape = {
  id: 'popcorn',
  label: 'Popcorn',
  family: 'media',
  keywords: ['popcorn', 'movie night', 'movie snacks'],
  outline: [
    { line: [[0.18, 0.52], [0.27, 0.04], [0.73, 0.04], [0.82, 0.52], [0.18, 0.52]], width: 0.045 },
    ...mirrored([[0.34, 0.51], [0.38, 0.05]], { width: 0.03 }),
    { line: [[0.5, 0.51], [0.5, 0.05]], width: 0.03 },
    ...heap,
    { arc: [0.44, 0.6, 0.06, 20, 200], width: 0.026 },
    { arc: [0.6, 0.58, 0.055, 0, 170], width: 0.026 },
    ...popped,
  ],
  motion: { kind: 'fall', parts: ['pop2', 'pop1', 'pop3'], seconds: 1.8, distance: -0.05 },
};
