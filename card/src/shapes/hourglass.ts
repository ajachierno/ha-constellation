import { mirrored } from './draw';
import type { Shape } from './shape';

export const hourglass: Shape = {
  id: 'hourglass',
  label: 'Hourglass',
  family: 'time',
  keywords: ['waiting', 'pending', 'in progress'],
  weak: ['wait', 'hold on'],
  except: ['waiting on you', 'waiting for you', 'you waiting', 'you are waiting', "you're waiting"],
  outline: [
    { line: [[0.18, 0.95], [0.82, 0.95]], width: 0.055 },
    { line: [[0.18, 0.05], [0.82, 0.05]], width: 0.055 },
    ...mirrored([[0.26, 0.95], [0.26, 0.78], [0.465, 0.54], [0.465, 0.46], [0.26, 0.22], [0.26, 0.05]], { width: 0.035 }),
    // The sand.
    { fill: [[0.35, 0.74], [0.65, 0.74], [0.5, 0.56]], weight: 0.9 },
    { fill: [[0.33, 0.1], [0.67, 0.1], [0.67, 0.18], [0.5, 0.3], [0.33, 0.18]], weight: 0.9 },
    { line: [[0.5, 0.55], [0.5, 0.31]], width: 0.012 },
  ],
  motion: { kind: 'flip', seconds: 4 },
};
