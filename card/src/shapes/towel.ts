import { disc } from './draw';
import type { Piece, Shape } from './shape';

export const towel: Shape = {
  id: 'towel',
  label: 'Towel',
  family: 'home',
  keywords: ['towel', 'towels', 'hand towel', 'hand towels', 'tea towel', 'dish towel', 'towel rack', 'towel rail'],
  except: ['throw in the towel', 'throwing in the towel', 'paper towel', 'paper towels'],
  // Over a rail.
  outline: [
    { line: [[0.05, 0.86], [0.95, 0.86]], width: 0.036 },
    { fill: disc(0.05, 0.86, 0.04), weight: 1.3 },
    { fill: disc(0.95, 0.86, 0.04), weight: 1.3 },
    // The front, and the shorter back behind it.
    { line: [[0.2, 0.86], [0.22, 0.92], [0.66, 0.92], [0.66, 0.1], [0.2, 0.1], [0.2, 0.86]], width: 0.042, part: 'cloth' },
    { line: [[0.66, 0.92], [0.78, 0.92], [0.8, 0.86], [0.8, 0.28], [0.66, 0.28]], width: 0.036, part: 'cloth' },
    { line: [[0.2, 0.3], [0.66, 0.3]], width: 0.028, part: 'cloth' },
    { line: [[0.2, 0.23], [0.66, 0.23]], width: 0.028, part: 'cloth' },
    ...[0.24, 0.32, 0.4, 0.48, 0.56, 0.63].map((x): Piece => ({ line: [[x, 0.1], [x, 0.03]], width: 0.02, part: 'cloth' })),
  ],
  motion: { kind: 'flap', part: 'cloth', hinge: 0.86, seconds: 3.6, degrees: 20 },
  depth: 0.07,
};
