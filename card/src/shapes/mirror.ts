import { mirrored } from './draw';
import type { Shape } from './shape';

export const mirror: Shape = {
  id: 'mirror',
  label: 'Mirror',
  family: 'home',
  keywords: ['mirror', 'mirrors', 'smart mirror', 'your reflection'],
  except: ['mirror your', 'mirror the', 'mirror my', 'wing mirror', 'rear view mirror'],
  // A tall one, hung between two posts.
  outline: [
    { arc: [0.5, 0.57, 0.27, 0, 360], ry: 0.38, width: 0.05 },
    { arc: [0.5, 0.57, 0.2, 0, 360], ry: 0.31, width: 0.022 },
    ...mirrored([[0.23, 0.57], [0.14, 0.57], [0.14, 0.12]], { width: 0.045 }),
    { line: [[0.14, 0.12], [0.86, 0.12]], width: 0.045 },
    ...mirrored([[0.05, 0.04], [0.14, 0.12], [0.23, 0.04]], { width: 0.045 }),
    // Light across the glass.
    { line: [[0.39, 0.56], [0.55, 0.76]], width: 0.032, part: 'glint' },
    { line: [[0.44, 0.45], [0.61, 0.66]], width: 0.032, part: 'glint' },
  ],
  motion: { kind: 'bob', part: 'glint', seconds: 3.2, x: 0.045 },
};
