import { mirrored } from './draw';
import type { Shape } from './shape';

export const apron: Shape = {
  id: 'apron',
  label: 'Apron',
  family: 'home',
  keywords: ['apron', 'aprons', 'kitchen apron', 'cooking apron', 'wear an apron'],
  outline: [
    // The loop for the neck, the bib and the skirt.
    { line: [[0.36, 0.76], [0.37, 0.88], [0.42, 0.95], [0.5, 0.975], [0.58, 0.95], [0.63, 0.88], [0.64, 0.76]], width: 0.028 },
    { line: [[0.34, 0.76], [0.66, 0.76]], width: 0.042 },
    ...mirrored([[0.34, 0.76], [0.33, 0.65], [0.28, 0.56], [0.18, 0.5], [0.16, 0.1], [0.2, 0.05], [0.5, 0.05]], { width: 0.045 }),
    // The strings, and a pocket.
    ...mirrored([[0.18, 0.5], [0.09, 0.47], [0.04, 0.39], [0.06, 0.3]], { width: 0.026 }),
    { line: [[0.33, 0.38], [0.33, 0.21], [0.37, 0.17], [0.63, 0.17], [0.67, 0.21], [0.67, 0.38], [0.33, 0.38]], width: 0.032 },
    { line: [[0.5, 0.38], [0.5, 0.17]], width: 0.02 },
  ],
  motion: { kind: 'sway', seconds: 3.6, degrees: 22 },
};
