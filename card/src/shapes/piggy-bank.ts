import { disc } from './draw';
import type { Shape } from './shape';

export const piggyBank: Shape = {
  id: 'piggy-bank',
  label: 'Piggy bank',
  family: 'money',
  keywords: ['piggy bank', 'savings', 'savings account', 'save money', 'saving money', 'saved money', 'allowance'],
  outline: [
    { arc: [0.48, 0.42, 0.33, 0, 360], ry: 0.25, width: 0.045, weight: 1.1 },
    // The snout, the ear and the eye.
    { line: [[0.78, 0.52], [0.93, 0.5], [0.93, 0.32], [0.78, 0.31]], width: 0.042 },
    { line: [[0.58, 0.65], [0.72, 0.77], [0.73, 0.58]], width: 0.038 },
    { fill: disc(0.69, 0.48, 0.03), weight: 2.4 },
    { line: [[0.28, 0.22], [0.28, 0.06], [0.39, 0.06], [0.4, 0.18]], width: 0.042 },
    { line: [[0.57, 0.18], [0.58, 0.06], [0.69, 0.06], [0.69, 0.23]], width: 0.042 },
    // A curl of a tail.
    { arc: [0.1, 0.5, 0.055, -40, 250], width: 0.03 },
    // The slot, and a coin on its way in.
    { line: [[0.35, 0.6], [0.51, 0.6]], width: 0.035, weight: 1.4 },
    { arc: [0.43, 0.86, 0.09, 0, 360], width: 0.036, weight: 1.3, part: 'coin' },
    { line: [[0.43, 0.9], [0.43, 0.82]], width: 0.026, weight: 1.3, part: 'coin' },
  ],
  motion: { kind: 'fall', parts: ['coin'], seconds: 2.2, distance: 0.2 },
};
