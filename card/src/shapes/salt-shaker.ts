import { disc } from './draw';
import type { Shape } from './shape';

export const saltShaker: Shape = {
  id: 'salt-shaker',
  label: 'Salt shaker',
  family: 'home',
  keywords: ['salt', 'salt shaker', 'salt shakers', 'pinch of salt', 'salt and pepper', 'table salt', 'sea salt', 'seasoning', 'sodium', 'salty'],
  except: ['grain of salt', 'road salt', 'epsom salt', 'salt water', 'water softener salt', 'softener salt', 'salt level', 'old salt'],
  outline: [
    // The cap and its holes.
    { arc: [0.5, 0.71, 0.23, 0, 180], ry: 0.25, width: 0.045 },
    { line: [[0.25, 0.71], [0.75, 0.71]], width: 0.045 },
    { fill: disc(0.5, 0.88, 0.022) },
    { fill: disc(0.41, 0.82, 0.022) },
    { fill: disc(0.59, 0.82, 0.022) },
    // The glass, with an S on it.
    { line: [[0.28, 0.71], [0.2, 0.12], [0.23, 0.06], [0.29, 0.04], [0.71, 0.04], [0.77, 0.06], [0.8, 0.12], [0.72, 0.71]], width: 0.045 },
    { line: [[0.6, 0.5], [0.56, 0.54], [0.5, 0.555], [0.43, 0.54], [0.395, 0.485], [0.42, 0.425], [0.5, 0.385], [0.58, 0.345], [0.605, 0.285], [0.57, 0.225], [0.5, 0.205], [0.43, 0.22], [0.39, 0.265]], width: 0.042 },
  ],
  motion: { kind: 'rock', seconds: 1.6, degrees: 13 },
};
