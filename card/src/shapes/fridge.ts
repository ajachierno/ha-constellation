import { around, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const FLAKE: XY = [0.55, 0.79];

export const fridge: Shape = {
  id: 'fridge',
  label: 'Fridge',
  family: 'home',
  keywords: ['fridge', 'fridges', 'refrigerator', 'refrigerators', 'freezer is', 'freezer door', 'freezer temperature', 'leftovers'],
  weak: ['freezer', 'freezers'],
  outline: [
    { line: rounded(0.2, 0.09, 0.8, 0.96, 0.07), width: 0.05 },
    { line: [[0.2, 0.62], [0.8, 0.62]], width: 0.04 },
    // The handles, one a door.
    { line: [[0.31, 0.7], [0.31, 0.84]], width: 0.045 },
    { line: [[0.31, 0.3], [0.31, 0.53]], width: 0.045 },
    { line: [[0.3, 0.09], [0.3, 0.03]], width: 0.05 },
    { line: [[0.7, 0.09], [0.7, 0.03]], width: 0.05 },
    // Frost on the freezer's door.
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(FLAKE, 0.085, turn + 30), around(FLAKE, 0.085, turn + 210)], width: 0.024 })),
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 28 },
  depth: 0.18,
};
