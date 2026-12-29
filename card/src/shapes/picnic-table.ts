import { mirrored, rounded } from './draw';
import type { Shape } from './shape';

export const picnicTable: Shape = {
  id: 'picnic-table',
  label: 'Picnic table',
  family: 'home',
  keywords: ['picnic table', 'picnic tables', 'picnic bench', 'picnic benches', 'picnic area', 'patio table', 'outdoor table', 'eat outside'],
  outline: [
    // Seen from the end: the top, the two benches and the beam that holds them.
    { line: rounded(0.17, 0.75, 0.83, 0.84, 0.02), width: 0.04 },
    ...mirrored(rounded(0.02, 0.44, 0.24, 0.52, 0.02), { width: 0.036 }),
    { line: [[0.05, 0.41], [0.95, 0.41]], width: 0.042 },
    // The splayed legs.
    ...mirrored([[0.37, 0.75], [0.18, 0.13]], { width: 0.05 }),
    // The braces under the top.
    { line: [[0.36, 0.69], [0.64, 0.69]], width: 0.03 },
    ...mirrored([[0.5, 0.41], [0.41, 0.69]], { width: 0.026 }),
    { line: [[0.02, 0.12], [0.98, 0.12]], width: 0.022 },
  ],
  motion: { kind: 'sway', seconds: 5.4, degrees: 32 },
  depth: 0.18,
};
