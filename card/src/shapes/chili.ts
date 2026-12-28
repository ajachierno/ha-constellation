import type { Shape } from './shape';

export const chili: Shape = {
  id: 'chili',
  label: 'Chili pepper',
  family: 'home',
  keywords: ['chili', 'chilis', 'chili pepper', 'chili peppers', 'hot sauce', 'spicy', 'jalapeno', 'jalapenos', 'salsa'],
  outline: [
    { line: [[0.88, 0.69], [0.89, 0.56], [0.85, 0.42], [0.76, 0.29], [0.63, 0.18], [0.47, 0.1], [0.29, 0.06], [0.05, 0.08], [0.22, 0.15], [0.36, 0.24], [0.46, 0.36], [0.51, 0.5], [0.54, 0.61], [0.58, 0.7]], width: 0.045 },
    // The cap and the stalk.
    { line: [[0.55, 0.68], [0.62, 0.79], [0.73, 0.82], [0.85, 0.79], [0.92, 0.67], [0.83, 0.71], [0.75, 0.66], [0.66, 0.71], [0.55, 0.68]], width: 0.036 },
    { line: [[0.73, 0.82], [0.75, 0.89], [0.82, 0.95]], width: 0.045 },
    { line: [[0.79, 0.56], [0.75, 0.43], [0.66, 0.32], [0.55, 0.23]], width: 0.028 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 14 },
};
