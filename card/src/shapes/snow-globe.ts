import { disc, mirrored } from './draw';
import type { Piece, Shape } from './shape';

const flakes = ([[0.28, 0.72], [0.4, 0.86], [0.62, 0.84], [0.74, 0.7], [0.27, 0.54], [0.74, 0.52]] as const).map(
  ([x, y], i): Piece => ({ fill: disc(x, y, 0.022), weight: 3.2, part: `flake${(i % 3) + 1}` }),
);

export const snowGlobe: Shape = {
  id: 'snow-globe',
  label: 'Snow globe',
  family: 'home',
  keywords: ['snow globe', 'snow globes', 'snowglobe', 'snowglobes'],
  outline: [
    { arc: [0.5, 0.6, 0.38, -54, 234], width: 0.045 },
    // The stand.
    { line: [[0.24, 0.27], [0.76, 0.27], [0.84, 0.04], [0.16, 0.04], [0.24, 0.27]], width: 0.045 },
    { line: [[0.21, 0.15], [0.79, 0.15]], width: 0.024 },
    // A fir on snowy ground.
    { arc: [0.5, 0.3, 0.3, 28, 152], ry: 0.12, width: 0.026 },
    ...mirrored([[0.5, 0.78], [0.41, 0.64], [0.46, 0.64], [0.37, 0.5], [0.5, 0.5]], { width: 0.032 }),
    { line: [[0.5, 0.5], [0.5, 0.42]], width: 0.04 },
    ...flakes,
  ],
  motion: { kind: 'fall', parts: ['flake1', 'flake2', 'flake3'], seconds: 2.8, distance: 0.08 },
};
