import type { Shape } from './shape';

export const juiceBox: Shape = {
  id: 'juice-box',
  label: 'Juice box',
  family: 'home',
  keywords: ['juice box', 'juice boxes', 'juice', 'juices', 'fruit juice', 'cranberry juice', 'tomato juice', 'fruit punch'],
  except: ['out of juice', 'juice up', 'more juice left'],
  outline: [
    { line: [[0.16, 0.04], [0.62, 0.04], [0.62, 0.62], [0.16, 0.62], [0.16, 0.04]], width: 0.045 },
    { line: [[0.62, 0.04], [0.82, 0.15], [0.82, 0.73], [0.62, 0.62]], width: 0.04 },
    { line: [[0.16, 0.62], [0.36, 0.73], [0.82, 0.73]], width: 0.04 },
    // The straw, with its bend.
    { line: [[0.48, 0.68], [0.48, 0.9], [0.52, 0.94], [0.7, 0.97]], width: 0.045 },
    // A round fruit on the front.
    { arc: [0.39, 0.29, 0.13, 0, 360], width: 0.034 },
    { line: [[0.39, 0.42], [0.44, 0.49], [0.53, 0.51], [0.49, 0.44], [0.39, 0.42]], width: 0.026 },
    { arc: [0.39, 0.29, 0.075, 120, 190], width: 0.022 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 9 },
};
