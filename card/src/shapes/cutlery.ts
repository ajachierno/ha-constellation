import type { Piece, Shape } from './shape';

const tines = [0.14, 0.27, 0.4].map((x): Piece => ({ line: [[x, 0.95], [x, 0.68]], width: 0.036, part: 'fork' }));

export const cutlery: Shape = {
  id: 'cutlery',
  label: 'Knife and fork',
  family: 'home',
  keywords: ['dinner', 'lunch', 'restaurant', 'restaurants', 'meal', 'meals', 'supper', 'time to eat', 'cutlery', 'silverware'],
  outline: [
    ...tines,
    { line: [[0.14, 0.68], [0.15, 0.61], [0.19, 0.56], [0.27, 0.54], [0.35, 0.56], [0.39, 0.61], [0.4, 0.68]], width: 0.04, part: 'fork' },
    { line: [[0.27, 0.54], [0.27, 0.05]], width: 0.05, weight: 1.2, part: 'fork' },
    // The blade, with its edge to the right, over the handle.
    { line: [[0.68, 0.42], [0.68, 0.95], [0.76, 0.9], [0.82, 0.79], [0.85, 0.65], [0.85, 0.42], [0.68, 0.42]], width: 0.04, part: 'knife' },
    { line: [[0.72, 0.42], [0.72, 0.05]], width: 0.05, weight: 1.2, part: 'knife' },
  ],
  motion: [
    { kind: 'shift', part: 'fork', seconds: 2.8, x: 0.05 },
    { kind: 'shift', part: 'knife', seconds: 2.8, x: -0.05 },
  ],
};
