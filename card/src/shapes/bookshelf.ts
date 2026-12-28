import type { Piece, Shape } from './shape';

/** A book standing on a shelf: its left edge, foot, width and height. */
const book = (x: number, y: number, wide: number, high: number): Piece => ({
  line: [[x, y], [x, y + high], [x + wide, y + high], [x + wide, y]],
  width: 0.028,
});

export const bookshelf: Shape = {
  id: 'bookshelf',
  label: 'Bookshelf',
  family: 'home',
  keywords: ['bookshelf', 'bookshelves', 'bookcase', 'bookcases', 'shelf', 'shelves'],
  except: ['shelf life'],
  outline: [
    { line: [[0.1, 0.04], [0.1, 0.96], [0.9, 0.96], [0.9, 0.04]], width: 0.05 },
    ...[0.1, 0.39, 0.68].map((y): Piece => ({ line: [[0.1, y], [0.9, y]], width: 0.045 })),
    book(0.18, 0.68, 0.09, 0.2),
    book(0.27, 0.68, 0.08, 0.16),
    book(0.35, 0.68, 0.1, 0.2),
    // One leans on the others.
    { line: [[0.56, 0.71], [0.48, 0.87], [0.55, 0.9], [0.63, 0.74]], width: 0.028 },
    book(0.42, 0.39, 0.09, 0.16),
    book(0.51, 0.39, 0.1, 0.2),
    book(0.61, 0.39, 0.08, 0.17),
    book(0.69, 0.39, 0.11, 0.2),
    book(0.18, 0.1, 0.11, 0.2),
    book(0.29, 0.1, 0.09, 0.17),
    // And some lie flat.
    { line: [[0.52, 0.12], [0.52, 0.18], [0.8, 0.18], [0.8, 0.12]], width: 0.028 },
    { line: [[0.56, 0.18], [0.56, 0.25], [0.77, 0.25], [0.77, 0.18]], width: 0.028 },
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 28 },
  depth: 0.14,
};
