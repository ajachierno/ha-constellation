import type { Shape } from './shape';

export const jack: Shape = {
  id: 'jack',
  label: 'Car jack',
  family: 'tools',
  keywords: ['car jack', 'car jacks', 'scissor jack', 'floor jack', 'jack stand', 'jack stands', 'jack up the car', 'jacking up the car', 'jack the car up'],
  outline: [
    { line: [[0.24, 0.1], [0.68, 0.1]], width: 0.06 },
    // The four arms.
    { line: [[0.4, 0.13], [0.1, 0.45], [0.4, 0.77]], width: 0.05 },
    { line: [[0.52, 0.13], [0.82, 0.45], [0.52, 0.77]], width: 0.05 },
    // The saddle that holds the car.
    { line: [[0.28, 0.9], [0.28, 0.8], [0.64, 0.8], [0.64, 0.9]], width: 0.05 },
    // The screw, its nuts and the crank.
    { line: [[0.1, 0.45], [0.92, 0.45], [0.92, 0.28], [0.98, 0.28]], width: 0.03 },
    { arc: [0.1, 0.45, 0.05, 0, 360], width: 0.03 },
    { arc: [0.82, 0.45, 0.05, 0, 360], width: 0.03 },
    ...[0.24, 0.32, 0.4, 0.48, 0.56, 0.64].map((x) => ({ line: [[x, 0.42], [x + 0.03, 0.48]] as const, width: 0.014 })),
  ],
  motion: { kind: 'bob', seconds: 3, y: 0.03 },
};
