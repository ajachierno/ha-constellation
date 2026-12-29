import { disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A flower with five round petals. */
const bloom = (cx: number, cy: number, r: number): Piece[] => [
  {
    line: Array.from({ length: 51 }, (_, i): XY => {
      const t = (i / 50) * Math.PI * 2;
      const reach = r * (0.55 + 0.45 * Math.abs(Math.sin(t * 2.5)));
      return [cx + reach * Math.sin(t), cy + reach * Math.cos(t)];
    }),
    width: 0.034,
  },
  { fill: disc(cx, cy, r * 0.24), weight: 2 },
];

export const bouquet: Shape = {
  id: 'bouquet',
  label: 'Bouquet',
  family: 'good news',
  keywords: [
    'bouquet',
    ...['bouquet of flowers', 'bouquet of roses', 'bunch of flowers', 'wedding bouquet', 'bridal bouquet'],
    ...['bouquets', 'flower arrangement', 'flower arrangements', 'florist', 'florists', 'flower delivery'],
  ],
  outline: [
    ...bloom(0.5, 0.82, 0.16),
    ...bloom(0.22, 0.68, 0.16),
    ...bloom(0.78, 0.68, 0.16),
    ...bloom(0.5, 0.55, 0.13),
    // The paper, folded over at the front.
    ...mirrored([[0.16, 0.5], [0.44, 0.2], [0.33, 0.03], [0.5, 0.06]], { width: 0.042 }),
    ...mirrored([[0.16, 0.5], [0.34, 0.45], [0.5, 0.34]], { width: 0.036 }),
    { line: [[0.5, 0.34], [0.5, 0.24]], width: 0.026 },
    // The ribbon round it.
    { line: [[0.42, 0.2], [0.58, 0.2]], width: 0.045, weight: 1.3 },
    ...mirrored([[0.5, 0.2], [0.64, 0.28], [0.72, 0.21], [0.64, 0.14], [0.5, 0.2]], { width: 0.028 }),
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 7 },
};
