import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const wardrobe: Shape = {
  id: 'wardrobe',
  label: 'Wardrobe',
  family: 'home',
  keywords: ['wardrobe', 'closet', 'closets', 'walk-in closet', 'armoire', 'wardrobes', 'wardrobe door', 'wardrobe doors'],
  except: ['skeleton in the closet', 'skeletons in the closet', 'out of the closet', 'water closet'],
  // Both doors open.
  outline: [
    { line: [[0.24, 0.1], [0.24, 0.9], [0.76, 0.9], [0.76, 0.1], [0.24, 0.1]], width: 0.042 },
    { line: [[0.2, 0.94], [0.8, 0.94]], width: 0.045 },
    ...mirrored([[0.24, 0.9], [0.05, 0.96], [0.05, 0.04], [0.24, 0.1]], { width: 0.04 }),
    ...mirrored([[0.09, 0.56], [0.09, 0.44]], { width: 0.035 }),
    // The rail and what hangs on it.
    { line: [[0.24, 0.8], [0.76, 0.8]], width: 0.026 },
    { line: [[0.38, 0.8], [0.38, 0.75], [0.3, 0.69], [0.3, 0.42], [0.46, 0.42], [0.46, 0.69], [0.38, 0.75]], width: 0.028, part: 'clothes' },
    { line: [[0.62, 0.8], [0.62, 0.75], [0.55, 0.69], [0.58, 0.58], [0.53, 0.34], [0.71, 0.34], [0.66, 0.58], [0.69, 0.69], [0.62, 0.75]], width: 0.028, part: 'clothes' },
    // The drawer at the bottom.
    { line: [[0.24, 0.26], [0.76, 0.26]], width: 0.032 },
    { fill: disc(0.5, 0.18, 0.024), weight: 1.5 },
  ],
  motion: { kind: 'bob', part: 'clothes', seconds: 3, x: 0.012 },
  depth: 0.14,
};
