import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

const columns = [0.13, 0.29].flatMap((x): Piece[] => [
  ...mirrored([[x - 0.035, 0.2], [x - 0.035, 0.6]], { width: 0.026 }),
  ...mirrored([[x + 0.035, 0.2], [x + 0.035, 0.6]], { width: 0.026 }),
]);

/** A temple front with an ancient vase on show between the columns. */
export const museum: Shape = {
  id: 'museum',
  label: 'Museum',
  family: 'travel',
  keywords: ['museum', 'museums', 'art museum', 'history museum', 'art gallery', 'exhibit', 'exhibits', 'exhibition', 'exhibitions', 'artifact', 'artifacts'],
  outline: [
    { line: [[0.5, 0.96], [0.04, 0.72], [0.04, 0.63], [0.96, 0.63], [0.96, 0.72], [0.5, 0.96]], width: 0.042 },
    { line: [[0.5, 0.87], [0.25, 0.73], [0.75, 0.73], [0.5, 0.87]], width: 0.022 },
    ...columns,
    // The vase on its stand.
    ...mirrored([[0.44, 0.54], [0.46, 0.48], [0.41, 0.42], [0.42, 0.36], [0.47, 0.29]], { width: 0.026, weight: 1.3 }),
    { line: [[0.43, 0.54], [0.57, 0.54]], width: 0.026, weight: 1.3 },
    { line: [[0.42, 0.18], [0.42, 0.28], [0.58, 0.28], [0.58, 0.18]], width: 0.026 },
    { line: [[0.06, 0.16], [0.94, 0.16]], width: 0.042 },
    { line: [[0.02, 0.06], [0.98, 0.06]], width: 0.048 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 30 },
  depth: 0.14,
};
