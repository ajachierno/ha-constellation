import { around, mirrored } from './draw';
import type { Shape, XY } from './shape';

const FACE: XY = [0.5, 0.31];
const star = Array.from({ length: 11 }, (_, i) => around(FACE, i % 2 ? 0.068 : 0.155, 90 + i * 36));

export const medal: Shape = {
  id: 'medal',
  label: 'Medal',
  family: 'good news',
  keywords: ['medal', 'medals', 'gold medal', 'silver medal', 'bronze medal', 'olympics', 'olympic'],
  outline: [
    { arc: [...FACE, 0.28, 0, 360], width: 0.048, weight: 1.2 },
    { line: star, width: 0.03 },
    // The ribbon, in two bands.
    ...mirrored([[0.36, 0.6], [0.14, 0.97], [0.34, 0.97], [0.5, 0.7]], { width: 0.04 }),
    ...mirrored([[0.45, 0.6], [0.24, 0.96]], { width: 0.02 }),
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 9 },
};
