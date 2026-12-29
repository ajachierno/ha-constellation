import type { Shape } from './shape';

export const statue: Shape = {
  id: 'statue',
  label: 'Statue',
  family: 'travel',
  keywords: ['statue', 'statues', 'sculpture', 'sculptures', 'monument', 'monuments', 'statue of liberty', 'landmark', 'landmarks'],
  outline: [
    // The plinth.
    { line: [[0.2, 0.03], [0.8, 0.03]], width: 0.042 },
    { line: [[0.28, 0.03], [0.28, 0.19]], width: 0.038 },
    { line: [[0.72, 0.03], [0.72, 0.19]], width: 0.038 },
    { line: [[0.23, 0.2], [0.77, 0.2]], width: 0.044 },
    // The head and the robe.
    { arc: [0.46, 0.75, 0.07, 0, 360], width: 0.036, weight: 1.2 },
    { line: [[0.33, 0.21], [0.39, 0.45], [0.36, 0.61], [0.46, 0.65], [0.55, 0.62], [0.55, 0.45], [0.62, 0.21]], width: 0.04 },
    { line: [[0.44, 0.21], [0.46, 0.44]], width: 0.024 },
    { line: [[0.53, 0.21], [0.51, 0.4]], width: 0.024 },
    // The arm that holds up the torch.
    { line: [[0.55, 0.62], [0.66, 0.74]], width: 0.05, weight: 1.2 },
    { line: [[0.66, 0.68], [0.68, 0.83]], width: 0.034, weight: 1.2 },
    { line: [[0.62, 0.835], [0.745, 0.825]], width: 0.034, weight: 1.3 },
    { line: [[0.65, 0.855], [0.625, 0.905], [0.655, 0.94], [0.69, 0.99], [0.735, 0.94], [0.76, 0.9], [0.73, 0.85], [0.65, 0.855]], width: 0.026, weight: 1.5, part: 'flame' },
    // The other arm, with a book.
    { line: [[0.36, 0.61], [0.27, 0.47], [0.37, 0.4]], width: 0.036 },
    { line: [[0.28, 0.39], [0.24, 0.55]], width: 0.05, weight: 1.2 },
  ],
  motion: { kind: 'pulse', part: 'flame', centre: [0.69, 0.86], seconds: 1.3, amount: 0.14 },
};
