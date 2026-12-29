import type { Shape } from './shape';

export const milkCarton: Shape = {
  id: 'milk-carton',
  label: 'Milk carton',
  family: 'home',
  keywords: ['milk', 'carton of milk', 'milk carton', 'gallon of milk', 'oat milk', 'almond milk', 'soy milk', 'dairy'],
  outline: [
    { line: [[0.18, 0.58], [0.18, 0.04], [0.6, 0.04], [0.6, 0.58], [0.18, 0.58]], width: 0.045 },
    { line: [[0.6, 0.04], [0.82, 0.14], [0.82, 0.66], [0.6, 0.58]], width: 0.042 },
    // The sloping top and the crimped edge along it.
    { line: [[0.18, 0.58], [0.28, 0.82], [0.7, 0.82], [0.6, 0.58]], width: 0.042 },
    { line: [[0.7, 0.82], [0.82, 0.66]], width: 0.04 },
    { line: [[0.28, 0.82], [0.28, 0.95], [0.7, 0.95], [0.7, 0.82]], width: 0.042 },
    // A drop on the front.
    { line: [[0.39, 0.47], [0.45, 0.36], [0.48, 0.28], [0.46, 0.2], [0.39, 0.16], [0.32, 0.2], [0.3, 0.28], [0.33, 0.36], [0.39, 0.47]], width: 0.032 },
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 9 },
};
