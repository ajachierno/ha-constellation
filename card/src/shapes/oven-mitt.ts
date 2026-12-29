import { rounded } from './draw';
import type { Shape } from './shape';

export const ovenMitt: Shape = {
  id: 'oven-mitt',
  label: 'Oven mitt',
  family: 'home',
  keywords: ['oven mitts', 'oven mitt', 'oven glove', 'oven gloves', 'pot holder', 'pot holders', 'potholder', 'potholders', 'kitchen mitt', 'hot from the oven', 'out of the oven'],
  outline: [
    // The hand, with the thumb to the left.
    { line: [[0.36, 0.27], [0.33, 0.37], [0.24, 0.43], [0.13, 0.52], [0.09, 0.6], [0.11, 0.67], [0.18, 0.7], [0.26, 0.67], [0.36, 0.59], [0.36, 0.78], [0.4, 0.89], [0.48, 0.96], [0.6, 0.98], [0.72, 0.95], [0.8, 0.88], [0.84, 0.77], [0.84, 0.58], [0.8, 0.4], [0.78, 0.27]], width: 0.046 },
    // The cuff and its loop.
    { line: rounded(0.3, 0.04, 0.84, 0.26, 0.05), width: 0.044 },
    { line: [[0.38, 0.15], [0.76, 0.15]], width: 0.022 },
    // Quilting.
    { line: [[0.45, 0.82], [0.74, 0.53]], width: 0.02 },
    { line: [[0.45, 0.62], [0.7, 0.37]], width: 0.02 },
    { line: [[0.75, 0.82], [0.45, 0.52]], width: 0.02 },
    { line: [[0.75, 0.63], [0.5, 0.38]], width: 0.02 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 11 },
};
