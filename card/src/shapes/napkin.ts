import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const napkin: Shape = {
  id: 'napkin',
  label: 'Napkin',
  family: 'home',
  keywords: ['napkin', 'napkins', 'serviette', 'serviettes', 'paper napkins', 'napkin ring', 'napkin rings', 'tablecloth', 'table linen'],
  outline: [
    // The cloth, fanned out over the ring.
    { line: [[0.42, 0.42], [0.04, 0.78], [0.16, 0.86], [0.24, 0.8], [0.33, 0.94], [0.42, 0.85], [0.5, 0.97], [0.58, 0.85], [0.67, 0.94], [0.76, 0.8], [0.84, 0.86], [0.96, 0.78], [0.58, 0.42]], width: 0.042, weight: 1.1 },
    ...mirrored([[0.44, 0.44], [0.24, 0.8]], { width: 0.024 }),
    ...mirrored([[0.475, 0.44], [0.42, 0.85]], { width: 0.024 }),
    // The ring, and the ends below it.
    { line: rounded(0.34, 0.29, 0.66, 0.42, 0.05), width: 0.044 },
    { line: [[0.41, 0.29], [0.24, 0.07], [0.41, 0.03], [0.5, 0.09], [0.59, 0.03], [0.76, 0.07], [0.59, 0.29]], width: 0.042 },
    { line: [[0.5, 0.29], [0.5, 0.09]], width: 0.024 },
  ],
  motion: { kind: 'sway', seconds: 3.4, degrees: 22 },
};
