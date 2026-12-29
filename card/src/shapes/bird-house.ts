import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const birdHouse: Shape = {
  id: 'bird-house',
  label: 'Bird house',
  family: 'home',
  keywords: ['bird house', 'bird houses', 'birdhouses', 'nest box', 'nesting box', 'nesting boxes', 'birds are nesting'],
  outline: [
    { line: [[0.12, 0.62], [0.5, 0.97], [0.88, 0.62]], width: 0.06 },
    { line: [[0.23, 0.67], [0.27, 0.26], [0.73, 0.26], [0.77, 0.67]], width: 0.046 },
    // The way in, and the perch under it.
    { arc: [0.5, 0.61, 0.095, 0, 360], width: 0.04 },
    { fill: disc(0.5, 0.61, 0.06) },
    { line: [[0.5, 0.42], [0.5, 0.36]], width: 0.05 },
    { arc: [0.5, 0.42, 0.028, 0, 360], width: 0.03 },
    // The post.
    { line: [[0.18, 0.24], [0.82, 0.24]], width: 0.044 },
    ...mirrored([[0.455, 0.23], [0.455, 0.02]], { width: 0.034 }),
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 28 },
};
