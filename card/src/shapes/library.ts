import type { Piece, Shape } from './shape';

const SHELF = 0.14;

/** The spine of a book on the shelf, with a band near each end: its left edge, width and height. */
const spine = (x: number, wide: number, high: number, part?: string): Piece[] => [
  { line: [[x, SHELF], [x, SHELF + high], [x + wide, SHELF + high], [x + wide, SHELF], [x, SHELF]], width: 0.034, ...(part && { part }) },
  ...[0.12, high - 0.12].map((up): Piece => ({
    line: [[x + 0.03, SHELF + up], [x + wide - 0.03, SHELF + up]],
    width: 0.024,
    ...(part && { part }),
  })),
];

/** A row of books, one of them being taken out. */
export const library: Shape = {
  id: 'library',
  label: 'Library',
  family: 'data',
  keywords: ['library', 'libraries', 'librarian', 'library card', 'public library', 'library hours', 'library books', 'book club'],
  except: ['music library', 'photo library', 'media library', 'plex library'],
  outline: [
    { line: [[0.03, 0.1], [0.97, 0.1]], width: 0.055 },
    ...spine(0.07, 0.14, 0.62),
    ...spine(0.21, 0.12, 0.74),
    ...spine(0.33, 0.15, 0.56, 'taken'),
    ...spine(0.48, 0.13, 0.7),
    // The last leans on the others.
    { line: [[0.79, 0.14], [0.62, 0.72], [0.75, 0.76], [0.92, 0.18], [0.79, 0.14]], width: 0.034 },
    { line: [[0.688, 0.592], [0.758, 0.613]], width: 0.024 },
    { line: [[0.783, 0.268], [0.853, 0.289]], width: 0.024 },
  ],
  motion: { kind: 'shift', part: 'taken', seconds: 3.6, y: 0.14 },
};
