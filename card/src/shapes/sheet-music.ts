import { disc } from './draw';
import type { Piece, Shape } from './shape';

/** Five lines, the lowest at `foot`. */
const GAP = 0.052;
const stave = (foot: number): Piece[] =>
  [0, 1, 2, 3, 4].map((i): Piece => ({ line: [[0.17, foot + i * GAP], [0.83, foot + i * GAP]], width: 0.014 }));

/** A note with its head at x and y. */
const crotchet = (x: number, y: number, part: string): Piece[] => [
  { fill: disc(x, y, 0.038), weight: 2, part },
  { line: [[x + 0.034, y], [x + 0.034, y + 0.17]], width: 0.026, weight: 1.3, part },
];

export const sheetMusic: Shape = {
  id: 'sheet-music',
  label: 'Sheet music',
  family: 'media',
  keywords: ['sheet music', 'music sheet', 'music sheets', 'musical score', 'music notation', 'music theory', 'music lesson', 'music lessons', 'composer', 'composers', 'treble clef'],
  outline: [
    { line: [[0.08, 0.03], [0.92, 0.03], [0.92, 0.83], [0.78, 0.97], [0.08, 0.97], [0.08, 0.03]], width: 0.04 },
    { line: [[0.78, 0.97], [0.78, 0.83], [0.92, 0.83]], width: 0.028 },
    ...stave(0.57),
    ...stave(0.17),
    ...crotchet(0.27, 0.596, 'one'),
    ...crotchet(0.48, 0.648, 'two'),
    ...crotchet(0.69, 0.7, 'three'),
    ...crotchet(0.27, 0.3, 'four'),
    // A pair joined by a beam.
    ...crotchet(0.5, 0.196, 'five'),
    ...crotchet(0.7, 0.248, 'five'),
    { line: [[0.534, 0.366], [0.734, 0.418]], width: 0.045, weight: 1.5, part: 'five' },
  ],
  motion: { kind: 'signal', parts: ['one', 'two', 'three', 'four', 'five'], seconds: 3, low: 0.4 },
};
