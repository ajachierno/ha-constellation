import { mirrored, rounded } from './draw';
import type { Piece, Shape } from './shape';

export const laundryBasket: Shape = {
  id: 'laundry-basket',
  label: 'Laundry basket',
  family: 'home',
  keywords: ['laundry basket', 'laundry hamper', 'dirty laundry', 'dirty clothes', 'clothes basket', 'washing basket', 'pile of laundry', 'fold the laundry', 'folding laundry', 'laundry to fold'],
  except: ['air your dirty laundry', 'airing dirty laundry'],
  outline: [
    { line: rounded(0.05, 0.5, 0.95, 0.59, 0.035), width: 0.04 },
    { line: [[0.11, 0.5], [0.2, 0.08], [0.24, 0.05], [0.76, 0.05], [0.8, 0.08], [0.89, 0.5]], width: 0.045 },
    // The holes in its side.
    ...[0.2, 0.32, 0.44].flatMap((y, row): Piece[] =>
      [-1.5, -0.5, 0.5, 1.5].map((i): Piece => ({ line: [[0.5 + i * (0.125 + row * 0.012), y - 0.05], [0.5 + i * (0.13 + row * 0.012), y + 0.015]], width: 0.034 })),
    ),
    // The heap of clothes.
    { line: [[0.12, 0.59], [0.15, 0.7], [0.24, 0.76], [0.33, 0.74], [0.38, 0.84], [0.5, 0.9], [0.62, 0.86], [0.67, 0.76], [0.77, 0.77], [0.86, 0.7], [0.88, 0.59]], width: 0.04, part: 'clothes' },
    { line: [[0.33, 0.74], [0.42, 0.69], [0.46, 0.6]], width: 0.026, part: 'clothes' },
    { line: [[0.67, 0.76], [0.58, 0.72], [0.55, 0.65]], width: 0.026, part: 'clothes' },
    // A collar, so the heap is plainly clothes.
    ...mirrored([[0.43, 0.87], [0.46, 0.79], [0.5, 0.83]], { width: 0.024, part: 'clothes' }),
  ],
  motion: { kind: 'pulse', part: 'clothes', centre: [0.5, 0.59], seconds: 3.2, amount: 0.05 },
  depth: 0.16,
};
