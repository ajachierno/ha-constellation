import type { Shape } from './shape';

export const envelope: Shape = {
  id: 'envelope',
  label: 'Envelope',
  family: 'mail',
  keywords: ['email', 'emails', 'inbox', 'mail'],
  weak: ['message'],
  outline: [
    { line: [[0.01, 0.8], [0.01, 0.2], [0.99, 0.2], [0.99, 0.8], [0.01, 0.8]], width: 0.035 },
    // The folds, which stay put, so it is an envelope wherever the flap is.
    { line: [[0.01, 0.8], [0.5, 0.42], [0.99, 0.8]], width: 0.03 },
    { line: [[0.01, 0.2], [0.36, 0.53]], width: 0.022 },
    { line: [[0.99, 0.2], [0.64, 0.53]], width: 0.022 },
    { line: [[0.01, 0.8], [0.5, 0.42], [0.99, 0.8]], width: 0.025, weight: 0.7, part: 'flap' },
  ],
  motion: { kind: 'flap', part: 'flap', hinge: 0.8, seconds: 3.6, degrees: 60 },
};
