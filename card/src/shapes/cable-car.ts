import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

/** A cabin hung from a sloping cable. */
export const cableCar: Shape = {
  id: 'cable-car',
  label: 'Cable car',
  family: 'travel',
  keywords: ['cable car', 'cable cars', 'gondola', 'gondolas', 'gondola ride', 'gondola lift', 'aerial tramway', 'cableway'],
  outline: [
    { line: [[0.02, 0.8], [0.98, 0.96]], width: 0.034 },
    ...[0.42, 0.58].map((x): Piece => ({ fill: disc(x, 0.845 + (x - 0.5) / 6, 0.035), weight: 1.8 })),
    { line: [[0.4, 0.8], [0.6, 0.835]], width: 0.032 },
    { line: [[0.5, 0.82], [0.5, 0.6]], width: 0.045, weight: 1.2 },
    { line: rounded(0.17, 0.06, 0.83, 0.6, 0.12), width: 0.045 },
    { line: [[0.18, 0.28], [0.82, 0.28]], width: 0.028 },
    { line: rounded(0.235, 0.34, 0.375, 0.53, 0.03), width: 0.024 },
    { line: rounded(0.625, 0.34, 0.765, 0.53, 0.03), width: 0.024 },
    { line: [[0.42, 0.07], [0.42, 0.54], [0.58, 0.54], [0.58, 0.07]], width: 0.026 },
    { line: [[0.5, 0.07], [0.5, 0.54]], width: 0.018 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 6 },
};
