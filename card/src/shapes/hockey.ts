import type { Shape } from './shape';

export const hockey: Shape = {
  id: 'hockey',
  label: 'Hockey stick and puck',
  family: 'good news',
  keywords: ['hockey', 'ice hockey', 'hockey game', 'hockey stick', 'hockey practice', 'puck', 'stanley cup', 'nhl'],
  outline: [
    // The stick, from the top of the shaft round the blade.
    {
      line: [[0.82, 0.96], [0.4, 0.24], [0.34, 0.21], [0.07, 0.24], [0.04, 0.17], [0.07, 0.1], [0.4, 0.06], [0.47, 0.1], [0.91, 0.91], [0.82, 0.96]],
      width: 0.04,
    },
    // Tape on the blade and at the grip.
    { line: [[0.16, 0.22], [0.18, 0.1]], width: 0.026 },
    { line: [[0.25, 0.21], [0.27, 0.09]], width: 0.026 },
    { line: [[0.73, 0.79], [0.82, 0.74]], width: 0.026 },
    // The puck.
    { arc: [0.77, 0.21, 0.16, 0, 360], ry: 0.055, width: 0.032, part: 'puck' },
    { line: [[0.61, 0.21], [0.61, 0.11]], width: 0.032, part: 'puck' },
    { line: [[0.93, 0.21], [0.93, 0.11]], width: 0.032, part: 'puck' },
    { arc: [0.77, 0.11, 0.16, 180, 360], ry: 0.055, width: 0.032, part: 'puck' },
  ],
  motion: [
    { kind: 'shift', part: 'puck', seconds: 2, x: 0.05 },
    { kind: 'rock', seconds: 3.4, degrees: 5 },
  ],
};
