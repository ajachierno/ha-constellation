import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The top edge of the left page, from the spine out. The foot has the same curve. */
const edge: readonly XY[] = [[0.5, 0.77], [0.44, 0.82], [0.35, 0.85], [0.25, 0.85], [0.14, 0.83], [0.05, 0.79]];
const FOOT = 0.58;
const page: XY[] = [...edge, ...[...edge].reverse().map(([x, y]): XY => [x, y - FOOT])];
const lines = [0.13, 0.25, 0.37].flatMap((down, i): Piece[] =>
  mirrored([[0.41, 0.83 - down], [0.35, 0.848 - down], [0.25, 0.85 - down], [0.15, 0.83 - down]], { width: 0.024, part: `line${i + 1}` }));

export const book: Shape = {
  id: 'book',
  label: 'Open book',
  family: 'home',
  keywords: ['book', 'books', 'audiobook', 'audiobooks', 'bedtime story', 'chapter', 'library book', 'recipe book', 'novel'],
  // The verb.
  except: ['book a', 'book an', 'book the', 'book it', 'book your', 'book me', 'book us', 'book now'],
  outline: [
    ...mirrored(page, { width: 0.042, weight: 1.2 }),
    { line: [[0.5, 0.77], [0.5, 0.19]], width: 0.036 },
    ...lines,
    // The cover under the pages.
    ...mirrored([[0.05, 0.13], [0.25, 0.17], [0.4, 0.15], [0.5, 0.1]], { width: 0.03 }),
  ],
  motion: { kind: 'signal', parts: ['line1', 'line2', 'line3'], seconds: 3, low: 0.3 },
};
