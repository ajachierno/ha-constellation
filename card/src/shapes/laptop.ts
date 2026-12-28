import { rounded } from './draw';
import type { Shape } from './shape';

export const laptop: Shape = {
  id: 'laptop',
  label: 'Laptop',
  family: 'data',
  keywords: ['laptop', 'laptops', 'macbook', 'chromebook', 'notebook computer'],
  outline: [
    { line: rounded(0.15, 0.36, 0.85, 0.86, 0.05), width: 0.045, part: 'lid' },
    { line: [[0.27, 0.72], [0.55, 0.72]], width: 0.026, part: 'lid' },
    { line: [[0.27, 0.61], [0.7, 0.61]], width: 0.026, part: 'lid' },
    { line: [[0.27, 0.5], [0.46, 0.5]], width: 0.026, part: 'lid' },
    { line: [[0.15, 0.33], [0.03, 0.14], [0.97, 0.14], [0.85, 0.33], [0.15, 0.33]], width: 0.042 },
    { line: [[0.41, 0.15], [0.44, 0.22], [0.56, 0.22], [0.59, 0.15]], width: 0.024 },
  ],
  // The lid tips forward and opens again.
  motion: { kind: 'flap', part: 'lid', hinge: 0.35, seconds: 4.4, degrees: 55 },
};
