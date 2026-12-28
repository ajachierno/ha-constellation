import { mirrored } from './draw';
import type { Shape } from './shape';

export const apple: Shape = {
  id: 'apple',
  label: 'Apple',
  family: 'home',
  // The word alone is more often the company.
  keywords: ['apples', 'an apple', 'apple pie', 'apple juice', 'piece of fruit', 'fruit', 'fruits'],
  weak: ['apple'],
  except: ['apple tv', 'apple music', 'apple home', 'apple homekit', 'an apple tv', 'an apple watch', 'an apple device'],
  outline: [
    ...mirrored(
      [[0.5, 0.68], [0.56, 0.72], [0.64, 0.75], [0.73, 0.745], [0.81, 0.71], [0.87, 0.64], [0.9, 0.54], [0.89, 0.42], [0.85, 0.29], [0.79, 0.18], [0.72, 0.1], [0.64, 0.055], [0.57, 0.055], [0.5, 0.085]],
      { width: 0.045 },
    ),
    { line: [[0.5, 0.67], [0.505, 0.78], [0.47, 0.9]], width: 0.036 },
    { line: [[0.52, 0.79], [0.56, 0.88], [0.64, 0.94], [0.77, 0.95], [0.73, 0.86], [0.65, 0.8], [0.52, 0.79]], width: 0.032 },
    { line: [[0.21, 0.56], [0.2, 0.46], [0.23, 0.35]], width: 0.028 },
 ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 10 },
};
