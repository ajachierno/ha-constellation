import type { Piece, Shape } from './shape';

const cakes = [0.23, 0.36, 0.49].flatMap((y): Piece[] => [
  { arc: [0.16, y + 0.06, 0.06, 90, 270], width: 0.036 },
  { arc: [0.84, y + 0.06, 0.06, 90, -90], width: 0.036 },
  { arc: [0.5, y, 0.34, 180, 360], ry: 0.09, width: 0.038 },
]);

export const pancakes: Shape = {
  id: 'pancakes',
  label: 'Pancakes',
  family: 'home',
  keywords: ['pancake', 'pancakes', 'stack of pancakes', 'pancake mix', 'flapjacks', 'maple syrup'],
  outline: [
    { arc: [0.5, 0.17, 0.46, 160, 380], ry: 0.12, width: 0.04 },
    ...cakes,
    { arc: [0.5, 0.63, 0.35, 0, 360], ry: 0.13, width: 0.04 },
    // Syrup running down the side.
    { line: [[0.3, 0.53], [0.3, 0.38]], width: 0.055 },
    { line: [[0.42, 0.51], [0.42, 0.27]], width: 0.055 },
    { line: [[0.68, 0.52], [0.68, 0.34]], width: 0.055 },
    // The pat of butter.
    { line: [[0.36, 0.63], [0.49, 0.57], [0.64, 0.63], [0.51, 0.69], [0.36, 0.63]], width: 0.036, weight: 1.3, part: 'butter' },
  ],
  motion: { kind: 'shift', part: 'butter', seconds: 3, y: 0.12 },
};
