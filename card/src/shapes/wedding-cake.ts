import type { Piece, Shape, XY } from './shape';

const heart = Array.from({ length: 33 }, (_, i): XY => {
  const t = (i / 32) * Math.PI * 2;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return [0.5 + 0.1 * Math.sin(t) ** 3, 0.89 + (0.1 * y) / 16];
});
/** One tier, `half` as wide as it is to each side, with loops of icing round it. */
const tier = (half: number, bottom: number, top: number, loops: number): Piece[] => [
  { line: [[0.5 - half, bottom], [0.5 - half, top], [0.5 + half, top], [0.5 + half, bottom]], width: 0.042 },
  {
    line: Array.from({ length: loops * 8 + 1 }, (_, i): XY => [
      0.5 - half + (i / (loops * 8)) * half * 2,
      top - 0.035 - 0.06 * Math.abs(Math.sin((i / 8) * Math.PI)),
    ]),
    width: 0.026,
  },
];

export const weddingCake: Shape = {
  id: 'wedding-cake',
  label: 'Wedding cake',
  family: 'good news',
  keywords: [
    ...['wedding cake', 'wedding cakes', 'tiered cake', 'wedding reception', 'wedding anniversary'],
    ...['bride and groom', 'newlyweds', 'just married'],
  ],
  outline: [
    ...tier(0.4, 0.08, 0.32, 5),
    ...tier(0.27, 0.32, 0.55, 4),
    ...tier(0.14, 0.55, 0.76, 2),
    { line: [[0.03, 0.06], [0.97, 0.06]], width: 0.045 },
    { line: heart, width: 0.034, weight: 1.3, part: 'heart' },
  ],
  motion: { kind: 'pulse', part: 'heart', centre: [0.5, 0.88], seconds: 1.5, amount: 0.09 },
};
