import { disc, rounded } from './draw';
import type { Shape } from './shape';

export const santaHat: Shape = {
  id: 'santa-hat',
  label: 'Santa hat',
  family: 'good news',
  keywords: ['santa', 'santa claus', 'santa hat', 'father christmas', 'north pole', 'ho ho ho', 'reindeer'],
  outline: [
    { line: rounded(0.04, 0.09, 0.78, 0.28, 0.09), width: 0.045 },
    // Up the side and over to where the end hangs down.
    {
      line: [[0.11, 0.28], [0.13, 0.42], [0.19, 0.58], [0.28, 0.72], [0.39, 0.82], [0.51, 0.87], [0.63, 0.86], [0.73, 0.8], [0.81, 0.7], [0.86, 0.58], [0.87, 0.51]],
      width: 0.045,
    },
    { line: [[0.79, 0.49], [0.75, 0.56], [0.7, 0.61], [0.63, 0.64]], width: 0.04 },
    { line: [[0.63, 0.64], [0.67, 0.53], [0.7, 0.4], [0.71, 0.28]], width: 0.04 },
    { arc: [0.86, 0.41, 0.095, 0, 360], width: 0.045, weight: 1.2 },
    { fill: disc(0.86, 0.41, 0.09), weight: 0.6 },
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 11 },
};
