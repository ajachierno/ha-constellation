import { disc } from './draw';
import type { Shape } from './shape';

export const info: Shape = {
  id: 'info',
  label: 'Information',
  family: 'data',
  keywords: ['info', 'more information', 'additional information', 'for your information', 'fyi', 'fun fact', 'fun facts', 'did you know', 'trivia', 'according to wikipedia'],
  weak: ['information', 'facts', 'details'],
  outline: [
    { arc: [0.5, 0.5, 0.44, 0, 360], width: 0.055 },
    { fill: disc(0.5, 0.735, 0.06), weight: 1.8, part: 'letter' },
    { line: [[0.4, 0.58], [0.51, 0.58], [0.51, 0.25]], width: 0.065, weight: 1.5, part: 'letter' },
    { line: [[0.38, 0.25], [0.64, 0.25]], width: 0.06, weight: 1.5, part: 'letter' },
  ],
  motion: { kind: 'pulse', part: 'letter', centre: [0.5, 0.5], seconds: 2, amount: 0.08 },
};
