import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** Tracks under it, and a blade as tall as its bonnet. */
export const bulldozer: Shape = {
  id: 'bulldozer',
  label: 'Bulldozer',
  family: 'tools',
  keywords: ['bulldozer', 'bulldozers', 'bulldozed', 'bulldozing', 'demolition', 'demolished', 'earth mover', 'land clearing'],
  outline: [
    { line: rounded(0.04, 0.12, 0.68, 0.37, 0.124), width: 0.045 },
    ...[0.17, 0.36, 0.55].map((x): Piece => ({ arc: [x, 0.245, 0.055, 0, 360], width: 0.026 })),
    { line: [[0.09, 0.38], [0.09, 0.57], [0.4, 0.57], [0.64, 0.55], [0.64, 0.38]], width: 0.042 },
    { line: [[0.15, 0.57], [0.15, 0.87], [0.4, 0.87], [0.42, 0.57]], width: 0.036 },
    { line: [[0.11, 0.88], [0.45, 0.88]], width: 0.042 },
    { line: [[0.55, 0.56], [0.55, 0.74]], width: 0.036 },
    { line: [[0.36, 0.245], [0.83, 0.22]], width: 0.034, part: 'blade' },
    { line: [[0.62, 0.46], [0.83, 0.4]], width: 0.026, part: 'blade' },
    { line: [[0.95, 0.62], [0.87, 0.53], [0.83, 0.4], [0.83, 0.26], [0.88, 0.16], [0.97, 0.1]], width: 0.065, weight: 1.6, part: 'blade' },
  ],
  motion: { kind: 'bob', part: 'blade', seconds: 2.6, y: 0.03 },
};
