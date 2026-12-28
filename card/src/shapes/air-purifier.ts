import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const wisps = [0.36, 0.5, 0.64].map((x, i): Piece => ({
  line: Array.from({ length: 11 }, (_, k): XY => [x + 0.028 * Math.sin((k / 10) * Math.PI * 2), 0.78 + k * 0.019]),
  width: 0.03,
  part: `air${i + 1}`,
}));

export const airPurifier: Shape = {
  id: 'air-purifier',
  label: 'Air purifier',
  family: 'home',
  keywords: ['air purifier', 'air purifiers', 'purifier', 'air quality', 'air filter', 'air filters', 'hepa filter', 'clean air'],
  outline: [
    { line: rounded(0.22, 0.05, 0.78, 0.7, 0.1), width: 0.045 },
    // The inlet.
    ...[0.33, 0.415, 0.5, 0.585, 0.67].map((x): Piece => ({ line: [[x, 0.13], [x, 0.31]], width: 0.028 })),
    // A leaf, for clean air.
    { line: [[0.39, 0.42], [0.38, 0.52], [0.44, 0.6], [0.52, 0.62], [0.62, 0.62], [0.62, 0.52], [0.58, 0.44], [0.5, 0.4], [0.39, 0.42]], width: 0.028 },
    { line: [[0.34, 0.37], [0.54, 0.55]], width: 0.022 },
    ...wisps,
  ],
  motion: { kind: 'fall', parts: ['air1', 'air3', 'air2'], seconds: 3, distance: -0.08 },
};
