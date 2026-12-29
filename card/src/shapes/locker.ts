import type { Piece, Shape } from './shape';

const door = (left: number): Piece[] => [
  { line: [[left, 0.12], [left + 0.31, 0.12], [left + 0.31, 0.9], [left, 0.9], [left, 0.12]], width: 0.03 },
  ...[0.82, 0.76, 0.7].map((y): Piece => ({ line: [[left + 0.08, y], [left + 0.23, y]], width: 0.026 })),
  ...[0.27, 0.21].map((y): Piece => ({ line: [[left + 0.08, y], [left + 0.23, y]], width: 0.026 })),
];

/** Two tall lockers side by side, one with a padlock on it. */
export const locker: Shape = {
  id: 'locker',
  label: 'Lockers',
  family: 'home',
  keywords: ['locker', 'lockers', 'locker room', 'gym locker', 'school locker', 'storage locker', 'parcel locker', 'changing room'],
  except: ['hurt locker'],
  outline: [
    { line: [[0.12, 0.07], [0.88, 0.07], [0.88, 0.96], [0.12, 0.96], [0.12, 0.07]], width: 0.045, weight: 1.2 },
    { line: [[0.2, 0.07], [0.2, 0.02]], width: 0.045 },
    { line: [[0.8, 0.07], [0.8, 0.02]], width: 0.045 },
    ...door(0.17),
    ...door(0.52),
    // A handle on the left, a padlock on the right.
    { line: [[0.41, 0.42], [0.41, 0.55]], width: 0.04 },
    { arc: [0.6, 0.52, 0.035, 0, 180], width: 0.022, part: 'lock' },
    { line: [[0.555, 0.41], [0.645, 0.41], [0.645, 0.51], [0.555, 0.51], [0.555, 0.41]], width: 0.026, part: 'lock' },
  ],
  motion: { kind: 'bob', part: 'lock', seconds: 1.8, x: 0.012 },
};
