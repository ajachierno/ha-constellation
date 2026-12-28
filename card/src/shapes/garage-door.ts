import type { Piece, Shape } from './shape';

const [LEFT, RIGHT, TOP] = [0.17, 0.83, 0.62];
/** The sections of the door, from the top down, with windows in the first. */
const sections: Piece[] = [
  ...[0.48, 0.34, 0.2].map((y): Piece => ({ line: [[LEFT, y], [RIGHT, y]], width: 0.025, part: 'door' })),
  { line: [[LEFT, 0.07], [RIGHT, 0.07]], width: 0.05, weight: 1.2, part: 'door' },
  ...[0.22, 0.425, 0.63].map((x): Piece => ({ fill: [[x, 0.52], [x + 0.15, 0.52], [x + 0.15, 0.585], [x, 0.585]], weight: 1.5, part: 'door' })),
];

export const garageDoor: Shape = {
  id: 'garage-door',
  label: 'Garage door',
  family: 'home',
  // With what may follow, so that "the garage door is open" is not some other door as well.
  keywords: ['garage door', 'garage doors', 'overhead door', 'garage door is open', 'garage door is closed', 'garage door opened', 'garage door sensor'],
  outline: [
    // A wide low front, nothing like the house.
    { line: [[0.02, 0.7], [0.5, 0.95], [0.98, 0.7]], width: 0.05 },
    { line: [[0.07, 0.7], [0.07, 0.03]], width: 0.04 },
    { line: [[0.93, 0.7], [0.93, 0.03]], width: 0.04 },
    { line: [[LEFT, 0.03], [LEFT, TOP], [RIGHT, TOP], [RIGHT, 0.03]], width: 0.035 },
    ...sections,
  ],
  motion: { kind: 'acts', seconds: 5, acts: { door: { high: [[0.4, 1], [1.9, 0.12], [2.9, 0.12], [4.6, 1]], pivot: [0.5, TOP] } } },
};
