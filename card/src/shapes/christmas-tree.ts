import { around, disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const star: XY[] = Array.from({ length: 11 }, (_, i) => around([0.5, 0.89], i % 2 ? 0.045 : 0.1, 90 + i * 36));
const baubles = ([[0.47, 0.65], [0.38, 0.46], [0.59, 0.49], [0.28, 0.23], [0.5, 0.28], [0.7, 0.22]] as const).map(
  ([x, y], i): Piece => ({ fill: disc(x, y, 0.036), weight: 2.6, part: `light${(i % 3) + 1}` }),
);

export const christmasTree: Shape = {
  id: 'christmas-tree',
  label: 'Christmas tree',
  family: 'home',
  keywords: ['christmas tree', 'christmas trees', 'tree lights', 'the tree is on', 'the tree is off', 'christmas eve', 'ornaments'],
  outline: [
    ...mirrored([[0.5, 0.81], [0.33, 0.58], [0.41, 0.58], [0.21, 0.36], [0.31, 0.36], [0.09, 0.13], [0.5, 0.13]], { width: 0.045 }),
    { line: [[0.42, 0.13], [0.42, 0.03], [0.58, 0.03], [0.58, 0.13]], width: 0.04 },
    { line: star, width: 0.022, weight: 1.3 },
    { fill: star, weight: 1 },
    ...baubles,
  ],
  motion: { kind: 'signal', parts: ['light1', 'light2', 'light3'], seconds: 2.4, low: 0.15 },
};
