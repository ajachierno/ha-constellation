import { disc } from './draw';
import type { Shape } from './shape';

export const cocktail: Shape = {
  id: 'cocktail',
  label: 'Cocktail',
  family: 'good news',
  keywords: ['cocktail', 'cocktails', 'martini', 'margarita', 'mojito', 'happy hour'],
  weak: ['drink', 'drinks'],
  outline: [
    { line: [[0.5, 0.4], [0.09, 0.84], [0.91, 0.84], [0.5, 0.4]], width: 0.045 },
    { line: [[0.22, 0.7], [0.78, 0.7]], width: 0.024 },
    { line: [[0.5, 0.4], [0.5, 0.08]], width: 0.042 },
    { line: [[0.27, 0.06], [0.73, 0.06]], width: 0.045 },
    // An olive on a stick.
    { line: [[0.44, 0.52], [0.74, 0.97]], width: 0.024, part: 'olive' },
    { arc: [0.527, 0.65, 0.075, 0, 360], width: 0.03, part: 'olive' },
    { fill: disc(0.527, 0.65, 0.025), weight: 2, part: 'olive' },
  ],
  motion: [
    { kind: 'rock', seconds: 3.6, degrees: 7 },
    { kind: 'bob', seconds: 2.4, x: 0.02, part: 'olive' },
  ],
};
