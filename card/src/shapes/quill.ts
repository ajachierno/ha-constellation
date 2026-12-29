import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const [FOOT, TIP]: [XY, XY] = [[0.3, 0.2], [0.9, 0.97]];
const LONG = Math.hypot(TIP[0] - FOOT[0], TIP[1] - FOOT[1]);
/** A point `t` of the way up the feather's bent shaft, and `off` to its left. */
const at = ([t, off]: readonly [number, number]): XY => {
  const [ux, uy] = [(TIP[0] - FOOT[0]) / LONG, (TIP[1] - FOOT[1]) / LONG];
  const out = off + 0.24 * t * (1 - t);
  return [FOOT[0] + ux * LONG * t - uy * out, FOOT[1] + uy * LONG * t + ux * out];
};
const edge = (points: readonly (readonly [number, number])[]): Piece => ({ line: points.map(at), width: 0.036, part: 'feather' });

export const quill: Shape = {
  id: 'quill',
  label: 'Quill',
  family: 'data',
  keywords: ['quill', 'poem', 'poems', 'poetry', 'poet', 'haiku', 'limerick', 'shakespeare', 'feather', 'feathers', 'calligraphy', 'author', 'the definition'],
  outline: [
    { line: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((t) => at([t, 0])), width: 0.034, part: 'feather' },
    // The two edges, split here and there as a feather is.
    edge([[0.3, 0], [0.34, 0.06], [0.42, 0.1], [0.52, 0.12], [0.5, 0.05], [0.6, 0.12], [0.72, 0.12], [0.7, 0.05], [0.8, 0.105], [0.9, 0.07], [1, 0]]),
    edge([[0.3, 0], [0.37, -0.07], [0.47, -0.11], [0.45, -0.045], [0.56, -0.12], [0.68, -0.13], [0.66, -0.05], [0.77, -0.12], [0.9, -0.08], [1, 0]]),
    // The ink pot.
    { line: [[0.2, 0.31], [0.44, 0.31]], width: 0.042 },
    ...mirrored([[0.24, 0.31], [0.24, 0.24], [0.13, 0.18], [0.1, 0.13], [0.1, 0.04], [0.32, 0.04]]).map((piece, i): Piece =>
      i && 'line' in piece ? { ...piece, line: piece.line.map(([x, y]): XY => [x - 0.36, y]), width: 0.045 } : { ...piece, width: 0.045 },
    ),
  ],
  motion: { kind: 'bob', part: 'feather', seconds: 2.6, x: 0.012, y: 0.02 },
};
