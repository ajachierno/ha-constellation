import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const lashes = [55, 90, 125].map((turn): Piece => ({
  line: [around([0.5, 0.2], 0.59, turn), around([0.5, 0.2], 0.7, turn)] satisfies XY[],
  width: 0.034,
}));

export const eye: Shape = {
  id: 'eye',
  label: 'Eye',
  family: 'home',
  keywords: ['eyes', 'eye doctor', 'eye exam', 'eyesight', 'optometrist', 'contact lenses', 'eye drops'],
  weak: ['eye'],
  except: ['keep an eye', 'keeping an eye', 'eye on', 'eyes on', 'eye out', 'eyes peeled'],
  outline: [
    // The lids, as two arcs that meet at the corners.
    { arc: [0.5, 0.2, 0.52, 148, 32], width: 0.045 },
    { arc: [0.5, 0.751, 0.52, 212, 328], width: 0.045 },
    ...lashes,
    { arc: [0.5, 0.476, 0.155, 0, 360], width: 0.036, part: 'iris' },
    { fill: disc(0.5, 0.476, 0.07), weight: 1.4, part: 'iris' },
  ],
  // Looking from side to side.
  motion: { kind: 'bob', part: 'iris', seconds: 3.6, x: 0.09 },
};
