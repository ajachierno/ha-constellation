import type { Piece, Shape } from './shape';

/** A whole column, from the steps to the beam. */
const column = (x: number): Piece[] => [
  { line: [[x - 0.034, 0.2], [x - 0.028, 0.6]], width: 0.028 },
  { line: [[x + 0.034, 0.2], [x + 0.028, 0.6]], width: 0.028 },
  { line: [[x - 0.055, 0.615], [x + 0.055, 0.615]], width: 0.032 },
];

export const temple: Shape = {
  id: 'temple',
  label: 'Greek temple',
  family: 'travel',
  keywords: ['greek temple', 'ancient greece', 'ancient greek', 'parthenon', 'acropolis', 'athens', 'ancient ruins', 'greek mythology', 'temple', 'temples'],
  outline: [
    // Three steps.
    { line: [[0.02, 0.04], [0.98, 0.04]], width: 0.036 },
    { line: [[0.06, 0.04], [0.06, 0.12], [0.94, 0.12], [0.94, 0.04]], width: 0.032 },
    { line: [[0.1, 0.12], [0.1, 0.195], [0.9, 0.195], [0.9, 0.12]], width: 0.032 },
    ...[0.17, 0.335, 0.5].flatMap(column),
    // Two columns have broken off.
    { line: [[0.631, 0.2], [0.635, 0.5], [0.655, 0.46], [0.675, 0.52], [0.695, 0.48], [0.699, 0.2]], width: 0.028 },
    { line: [[0.796, 0.2], [0.799, 0.33], [0.82, 0.38], [0.84, 0.33], [0.861, 0.36], [0.864, 0.2]], width: 0.028 },
    // What is left of the beam and the gable.
    { line: [[0.6, 0.64], [0.09, 0.64], [0.09, 0.72], [0.64, 0.72], [0.61, 0.68], [0.6, 0.64]], width: 0.034 },
    { line: [[0.09, 0.72], [0.5, 0.94], [0.68, 0.845], [0.65, 0.81], [0.67, 0.78], [0.64, 0.72]], width: 0.04 },
  ],
  motion: { kind: 'sway', seconds: 6.5, degrees: 22 },
};
