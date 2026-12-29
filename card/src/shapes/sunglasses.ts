import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const lens: XY[] = [
  [0.06, 0.6], [0.45, 0.6], [0.45, 0.48], [0.41, 0.37], [0.33, 0.3], [0.22, 0.29], [0.13, 0.34], [0.08, 0.44], [0.06, 0.6],
];
/** Dark glass, drawn as slanting lines. */
const shade = ([[[0.12, 0.42], [0.27, 0.57]], [[0.17, 0.36], [0.37, 0.56]], [[0.26, 0.34], [0.41, 0.49]]] as const).flatMap(
  ([from, to]): Piece[] => [
    { line: [from, to], width: 0.026 },
    { line: [[from[0] + 0.49, from[1]], [to[0] + 0.49, to[1]]], width: 0.026 },
  ],
);

export const sunglasses: Shape = {
  id: 'sunglasses',
  label: 'Sunglasses',
  family: 'weather',
  keywords: ['sunglasses', 'pair of sunglasses', 'your sunglasses', 'polarized', 'polarised', 'uv index', 'sun protection', 'shades on', 'bright and sunny', 'sunblock'],
  outline: [
    ...mirrored(lens, { width: 0.05 }),
    ...shade,
    { arc: [0.5, 0.52, 0.055, 15, 165], width: 0.045 },
    // The arms, going back over the top.
    ...mirrored([[0.06, 0.6], [0.03, 0.63], [0.1, 0.78], [0.17, 0.8]], { width: 0.045 }),
  ],
  motion: { kind: 'sway', seconds: 5.5, degrees: 30 },
};
