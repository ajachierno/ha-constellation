import type { Shape } from './shape';

export const banana: Shape = {
  id: 'banana',
  label: 'Banana',
  family: 'home',
  keywords: ['banana', 'bananas', 'banana bread', 'smoothie', 'smoothies'],
  outline: [
    {
      line: [
        // Down the outer side from the stalk to the tip, and back along the inner side.
        ...([[0.8, 0.95], [0.82, 0.83], [0.89, 0.72], [0.93, 0.58], [0.91, 0.43], [0.84, 0.29], [0.73, 0.18], [0.59, 0.1], [0.43, 0.065], [0.27, 0.07], [0.14, 0.11], [0.06, 0.17]] as const),
        ...([[0.07, 0.23], [0.14, 0.25], [0.28, 0.27], [0.42, 0.32], [0.54, 0.4], [0.62, 0.5], [0.67, 0.62], [0.69, 0.74], [0.7, 0.84], [0.69, 0.94], [0.8, 0.95]] as const),
      ],
      width: 0.045,
    },
    { line: [[0.76, 0.8], [0.8, 0.66], [0.79, 0.52], [0.73, 0.39], [0.62, 0.28], [0.48, 0.2], [0.33, 0.165], [0.16, 0.175]], width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 13 },
};
