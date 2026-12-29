import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The strokes of each letter, in a unit square of its own. */
const LETTERS: Readonly<Record<string, readonly (readonly XY[])[]>> = {
  E: [[[1, 1], [0, 1], [0, 0], [1, 0]], [[0, 0.5], [0.8, 0.5]]],
  F: [[[1, 1], [0, 1], [0, 0]], [[0, 0.5], [0.8, 0.5]]],
  P: [[[0, 0], [0, 1], [0.8, 1], [1, 0.78], [0.8, 0.48], [0, 0.48]]],
  T: [[[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]],
  O: [[[0.3, 0], [0, 0.3], [0, 0.7], [0.3, 1], [0.7, 1], [1, 0.7], [1, 0.3], [0.7, 0], [0.3, 0]]],
  Z: [[[0, 1], [1, 1], [0, 0], [1, 0]]],
};
const letter = (name: string, x: number, y: number, size: number, width: number, part: string): Piece[] =>
  LETTERS[name]!.map((line) => ({ line: line.map(([u, v]): XY => [x + (u - 0.5) * size, y + (v - 0.5) * size]), width, part }));

export const eyeChart: Shape = {
  id: 'eye-chart',
  label: 'Eye chart',
  family: 'data',
  keywords: ['eye chart', 'eye charts', 'vision test', 'eye test', 'twenty twenty vision', 'nearsighted', 'farsighted', 'blurry vision', 'optician', 'ophthalmologist'],
  outline: [
    { line: rounded(0.14, 0.03, 0.86, 0.97, 0.05), width: 0.042 },
    // The letters get smaller as they go down.
    ...letter('E', 0.5, 0.76, 0.24, 0.044, 'row1'),
    ...letter('F', 0.38, 0.49, 0.15, 0.032, 'row2'),
    ...letter('P', 0.62, 0.49, 0.15, 0.032, 'row2'),
    ...letter('T', 0.3, 0.29, 0.1, 0.024, 'row3'),
    ...letter('O', 0.5, 0.29, 0.1, 0.024, 'row3'),
    ...letter('Z', 0.7, 0.29, 0.1, 0.024, 'row3'),
    ...[0.28, 0.39, 0.5, 0.61, 0.72].map((x): Piece => ({ line: [[x - 0.025, 0.14], [x + 0.025, 0.14]], width: 0.032, part: 'row4' })),
  ],
  motion: { kind: 'signal', parts: ['row1', 'row2', 'row3', 'row4'], seconds: 4, low: 0.35 },
};
