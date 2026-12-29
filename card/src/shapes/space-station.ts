import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** A solar wing above the truss or below it. */
const wing = (x: number, side: number): Piece[] => {
  const [near, far] = [0.5 + side * 0.07, 0.5 + side * 0.42];
  return [
    { line: [[x - 0.065, near], [x + 0.065, near], [x + 0.065, far], [x - 0.065, far], [x - 0.065, near]], width: 0.032 },
    { line: [[x, 0.5], [x, far]], width: 0.02 },
    { line: [[x - 0.065, 0.5 + side * 0.245], [x + 0.065, 0.5 + side * 0.245]], width: 0.018 },
  ];
};
const wings = [0.1, 0.27, 0.73, 0.9].flatMap((x) => [...wing(x, 1), ...wing(x, -1)]);

export const spaceStation: Shape = {
  id: 'space-station',
  label: 'Space station',
  family: 'travel',
  keywords: ['space station', 'international space station', 'space stations', 'orbital station', 'iss', 'docked at the station', 'orbital laboratory'],
  outline: [
    ...wings,
    { line: [[0.03, 0.5], [0.42, 0.5]], width: 0.044 },
    { line: [[0.58, 0.5], [0.97, 0.5]], width: 0.044 },
    // The rooms, end to end.
    { line: rounded(0.42, 0.38, 0.58, 0.62, 0.04), width: 0.042 },
    { line: rounded(0.44, 0.62, 0.56, 0.84, 0.04), width: 0.036 },
    { line: rounded(0.44, 0.16, 0.56, 0.38, 0.04), width: 0.036 },
    { arc: [0.5, 0.5, 0.032, 0, 360], width: 0.024 },
  ],
  motion: [
    { kind: 'sway', seconds: 6, degrees: 22 },
    { kind: 'bob', seconds: 5, y: 0.02 },
  ],
};
