import type { Shape } from './shape';

export const slowCooker: Shape = {
  id: 'slow-cooker',
  label: 'Slow cooker',
  family: 'home',
  keywords: ['slow cooker', 'slow cookers', 'slow cooked', 'slow cooking', 'slow cook', 'pot roast', 'pulled pork', 'pressure cooker', 'multicooker', 'cook on low'],
  outline: [
    // The glass lid.
    { arc: [0.5, 0.66, 0.36, 0, 180], ry: 0.2, width: 0.04, part: 'lid' },
    { line: [[0.44, 0.86], [0.44, 0.93], [0.56, 0.93], [0.56, 0.86]], width: 0.036, part: 'lid' },
    { arc: [0.5, 0.66, 0.26, 115, 155], ry: 0.13, width: 0.02, part: 'lid' },
    { line: [[0.09, 0.64], [0.91, 0.64]], width: 0.046 },
    // The housing, its side handles and feet.
    { line: [[0.13, 0.64], [0.14, 0.22], [0.18, 0.13], [0.26, 0.1], [0.74, 0.1], [0.82, 0.13], [0.86, 0.22], [0.87, 0.64]], width: 0.046 },
    { line: [[0.13, 0.52], [0.03, 0.52], [0.03, 0.41], [0.13, 0.41]], width: 0.036 },
    { line: [[0.87, 0.52], [0.97, 0.52], [0.97, 0.41], [0.87, 0.41]], width: 0.036 },
    { line: [[0.25, 0.1], [0.25, 0.04]], width: 0.046 },
    { line: [[0.75, 0.1], [0.75, 0.04]], width: 0.046 },
    // The dial, with its settings round it.
    { arc: [0.5, 0.33, 0.1, 0, 360], width: 0.034 },
    { line: [[0.5, 0.33], [0.5, 0.41]], width: 0.03, part: 'pointer' },
    { line: [[0.33, 0.4], [0.3, 0.42]], width: 0.026 },
    { line: [[0.5, 0.5], [0.5, 0.53]], width: 0.026 },
    { line: [[0.67, 0.4], [0.7, 0.42]], width: 0.026 },
  ],
  motion: { kind: 'bob', part: 'lid', seconds: 1.1, y: 0.012 },
};
