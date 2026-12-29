import { disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const lamps: readonly XY[] = [[0.17, 0.62], [0.33, 0.575], [0.5, 0.56], [0.67, 0.575], [0.83, 0.62]];

export const ufo: Shape = {
  id: 'ufo',
  label: 'Flying saucer',
  family: 'travel',
  keywords: ['ufo', 'ufos', 'flying saucer', 'flying saucers', 'alien', 'aliens'],
  outline: [
    { arc: [0.5, 0.62, 0.46, 0, 360], ry: 0.135, width: 0.044 },
    { arc: [0.5, 0.72, 0.21, 0, 180], ry: 0.24, width: 0.04 },
    { arc: [0.5, 0.72, 0.21, 180, 360], ry: 0.05, width: 0.026 },
    ...lamps.map(([x, y], i): Piece => ({ fill: disc(x, y, 0.03), weight: 1.8, part: `lamp${i + 1}` })),
    // The beam under it.
    ...mirrored([[0.36, 0.45], [0.2, 0.05]], { width: 0.034 }),
    ...mirrored([[0.45, 0.38], [0.4, 0.05]], { width: 0.024 }),
  ],
  motion: [
    { kind: 'signal', parts: ['lamp1', 'lamp2', 'lamp3', 'lamp4', 'lamp5'], seconds: 2, low: 0.2 },
    { kind: 'bob', seconds: 3.6, y: 0.025 },
  ],
};
