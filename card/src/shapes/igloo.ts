import { disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const flakes: readonly XY[] = [[0.12, 0.72], [0.3, 0.92], [0.68, 0.94], [0.88, 0.76]];

export const igloo: Shape = {
  id: 'igloo',
  label: 'Igloo',
  family: 'travel',
  keywords: ['igloo', 'igloos', 'inuit', 'snow fort', 'snow forts'],
  outline: [
    { arc: [0.5, 0.12, 0.45, 0, 180], ry: 0.62, width: 0.044 },
    { line: [[0.02, 0.12], [0.98, 0.12]], width: 0.042 },
    // The way in.
    { line: [[0.32, 0.12], [0.32, 0.26]], width: 0.036 },
    { arc: [0.5, 0.26, 0.18, 180, 0], width: 0.036 },
    { line: [[0.68, 0.26], [0.68, 0.12]], width: 0.036 },
    { line: [[0.41, 0.12], [0.41, 0.25]], width: 0.028 },
    { arc: [0.5, 0.25, 0.09, 180, 0], width: 0.028 },
    { line: [[0.59, 0.25], [0.59, 0.12]], width: 0.028 },
    // The blocks of snow.
    ...mirrored([[0.08, 0.32], [0.32, 0.32]], { width: 0.024 }),
    { line: [[0.17, 0.53], [0.83, 0.53]], width: 0.024 },
    ...mirrored([[0.2, 0.12], [0.2, 0.32]], { width: 0.022 }),
    ...mirrored([[0.28, 0.32], [0.3, 0.53]], { width: 0.022 }),
    { line: [[0.5, 0.44], [0.5, 0.53]], width: 0.022 },
    ...mirrored([[0.4, 0.53], [0.42, 0.72]], { width: 0.022 }),
    ...flakes.map(([x, y], i): Piece => ({ fill: disc(x, y, 0.022), weight: 2, part: `flake${i + 1}` })),
  ],
  motion: { kind: 'fall', parts: ['flake1', 'flake3', 'flake2', 'flake4'], seconds: 2.6, distance: 0.08 },
};
