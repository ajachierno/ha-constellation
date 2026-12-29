import { mirrored } from './draw';
import type { Shape } from './shape';

export const superheroCape: Shape = {
  id: 'superhero-cape',
  label: 'Superhero cape',
  family: 'good news',
  keywords: ['superhero', 'superheroes', 'super hero', 'super heroes', 'superhero cape', 'superhero costume', 'superpower', 'superpowers', 'save the day', 'saves the day'],
  outline: [
    // The mask.
    ...mirrored([[0.5, 0.9], [0.4, 0.93], [0.27, 0.92], [0.18, 0.96], [0.21, 0.82], [0.29, 0.73], [0.41, 0.72], [0.5, 0.79]], { width: 0.04 }),
    ...mirrored([[0.29, 0.84], [0.36, 0.86], [0.43, 0.82], [0.36, 0.785], [0.29, 0.84]], { width: 0.026 }),
    // The cape, tied at the neck and flying out.
    ...mirrored([[0.5, 0.59], [0.41, 0.62], [0.34, 0.6], [0.26, 0.42], [0.17, 0.24], [0.05, 0.09], [0.17, 0.12], [0.27, 0.05], [0.39, 0.11], [0.5, 0.05]], { width: 0.044 }),
    ...mirrored([[0.42, 0.52], [0.36, 0.34], [0.28, 0.17]], { width: 0.026 }),
    { line: [[0.5, 0.5], [0.5, 0.18]], width: 0.026 },
  ],
  motion: [
    { kind: 'sway', seconds: 3, degrees: 26 },
    { kind: 'pulse', seconds: 2, amount: 0.04 },
  ],
};
