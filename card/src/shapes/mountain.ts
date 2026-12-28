import type { Shape } from './shape';

export const mountain: Shape = {
  id: 'mountain',
  label: 'Mountain',
  family: 'travel',
  keywords: ['mountain', 'mountains', 'ski trip', 'elevation', 'the summit'],
  weak: ['peak', 'trail'],
  outline: [
    { line: [[0.02, 0.12], [0.4, 0.9], [0.78, 0.12]], width: 0.048 },
    // The one behind it.
    { line: [[0.605, 0.48], [0.71, 0.66], [0.98, 0.12]], width: 0.042 },
    { line: [[0.02, 0.12], [0.98, 0.12]], width: 0.042 },
    // Snow on both.
    { line: [[0.273, 0.64], [0.335, 0.57], [0.4, 0.65], [0.465, 0.57], [0.527, 0.64]], width: 0.032 },
    { line: [[0.65, 0.54], [0.71, 0.49], [0.77, 0.54]], width: 0.028 },
 ],
  motion: { kind: 'sway', seconds: 7, degrees: 26 },
};
