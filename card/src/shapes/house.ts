import type { Shape } from './shape';

export const house: Shape = {
  id: 'house',
  label: 'House',
  family: 'home',
  keywords: ['garage'],
  // Said of nearly everything here, so "house" is not enough alone.
  weak: ['house', 'home', 'door'],
  outline: [
    { line: [[0.02, 0.5], [0.5, 0.95], [0.98, 0.5]], width: 0.05, weight: 1.3 },
    { line: [[0.15, 0.58], [0.15, 0.06], [0.85, 0.06], [0.85, 0.58]], width: 0.035 },
    { line: [[0.42, 0.06], [0.42, 0.38], [0.58, 0.38], [0.58, 0.06]], width: 0.03 },
    { line: [[0.7, 0.82], [0.7, 0.92], [0.8, 0.92], [0.8, 0.72]], width: 0.03 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 38 },
  depth: 0.14,
};
