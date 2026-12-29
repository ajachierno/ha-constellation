import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const steam = [0.2, 0.8].map((x, i): Piece => ({
  line: Array.from({ length: 13 }, (_, k): XY => [x + 0.025 * Math.sin((k / 12) * Math.PI * 2), 0.73 + (k / 12) * 0.18]),
  width: 0.028,
  part: `steam${i + 1}`,
}));

export const dumpling: Shape = {
  id: 'dumpling',
  label: 'Dumpling',
  family: 'home',
  keywords: ['dumpling', 'dumplings', 'gyoza', 'potsticker', 'potstickers', 'wonton', 'wontons', 'dim sum', 'pierogi', 'ravioli'],
  outline: [
    // The dumpling, gathered into a knot on top.
    ...mirrored([[0.46, 0.76], [0.4, 0.7], [0.28, 0.64], [0.18, 0.56], [0.13, 0.46], [0.13, 0.37], [0.18, 0.29]], { width: 0.044 }),
    { arc: [0.5, 0.81, 0.065, -50, 230], width: 0.038 },
    ...mirrored([[0.44, 0.71], [0.34, 0.61], [0.28, 0.49]], { width: 0.032 }),
    ...mirrored([[0.48, 0.71], [0.44, 0.6], [0.42, 0.46]], { width: 0.032 }),
    // The bamboo steamer it sits in.
    { line: [[0.05, 0.28], [0.95, 0.28], [0.95, 0.07], [0.05, 0.07], [0.05, 0.28]], width: 0.044 },
    { line: [[0.05, 0.175], [0.95, 0.175]], width: 0.026 },
    ...steam,
  ],
  motion: { kind: 'fall', parts: ['steam1', 'steam2'], seconds: 2.6, distance: -0.06 },
};
