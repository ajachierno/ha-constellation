import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** A stripe over the top and down the front of every fold. */
const stripe = (x: number): Piece => ({ line: [[x + 0.1, 0.84], [x, 0.62], [x, 0.24]], width: 0.022 });

export const blanket: Shape = {
  id: 'blanket',
  label: 'Blanket',
  family: 'home',
  keywords: ['blanket', 'blankets', 'throw blanket', 'electric blanket', 'heated blanket', 'weighted blanket', 'quilt', 'quilts', 'comforter'],
  except: ['blanket statement', 'blanket ban', 'blanket of snow', 'blanket of fog', 'blanket of clouds', 'wet blanket'],
  // Folded in three, with its fringe over the front.
  outline: [
    { line: [[0.08, 0.62], [0.18, 0.84], [0.96, 0.84], [0.92, 0.62]], width: 0.04 },
    { line: rounded(0.04, 0.5, 0.94, 0.62, 0.055), width: 0.04 },
    { line: rounded(0.04, 0.37, 0.94, 0.5, 0.06), width: 0.04 },
    { line: rounded(0.04, 0.24, 0.94, 0.37, 0.06), width: 0.04 },
    ...[0.22, 0.3, 0.68, 0.76].map(stripe),
    ...[0.12, 0.21, 0.3, 0.39, 0.48, 0.57, 0.66, 0.75, 0.84].map((x): Piece => ({ line: [[x, 0.24], [x - 0.01, 0.12]], width: 0.02, part: 'fringe' })),
  ],
  motion: [
    { kind: 'sway', seconds: 6, degrees: 24 },
    { kind: 'bob', part: 'fringe', seconds: 2.6, x: 0.012 },
  ],
  depth: 0.16,
};
