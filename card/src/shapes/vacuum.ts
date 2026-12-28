import { around, disc } from './draw';
import type { Piece, Shape } from './shape';

/** The brush that sweeps ahead of it, at its right corner. */
const bristles = [-5, 45, 95].map((turn): Piece => ({ line: [[0.84, 0.78], around([0.84, 0.78], 0.12, turn)], width: 0.024 }));

export const vacuum: Shape = {
  id: 'vacuum',
  label: 'Robot vacuum',
  family: 'home',
  keywords: ['vacuum', 'vacuuming', 'robot vacuum'],
  // From above, with its bumper at the front.
  outline: [
    { arc: [0.5, 0.47, 0.4, 0, 360], width: 0.045 },
    { arc: [0.5, 0.47, 0.475, 55, 150], width: 0.05, weight: 1.2 },
    { arc: [0.5, 0.4, 0.14, 0, 360], width: 0.032 },
    { fill: disc(0.5, 0.4, 0.05), weight: 1.8 },
    // The lid's edge is at the front. Behind the button it would be a mouth under an eye.
    { line: [[0.17, 0.68], [0.83, 0.68]], width: 0.03 },
    ...bristles,
  ],
  motion: [
    { kind: 'rock', seconds: 5, degrees: 38 },
    { kind: 'bob', seconds: 3.4, x: 0.05 },
  ],
};
