import type { Piece, Shape, XY } from './shape';

const flame = (x: number, y: number): XY[] => [[x, y], [x + 0.024, y + 0.03], [x + 0.018, y + 0.055], [x, y + 0.1], [x - 0.018, y + 0.055], [x - 0.024, y + 0.03], [x, y]];
/** Eight candles, and the taller one in the middle that lights them. */
const candles = [-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap((n): Piece[] => {
  const x = 0.5 + n * 0.11;
  const top = n ? 0.74 : 0.84;
  return [
    { line: [[x, 0.62], [x, top]], width: 0.034 },
    { fill: flame(x, top + 0.03), weight: 3, part: n ? `flame${Math.abs(n)}` : 'middle' },
  ];
});

export const menorah: Shape = {
  id: 'menorah',
  label: 'Menorah',
  family: 'good news',
  keywords: ['menorah', 'menorahs', 'hanukkah', 'chanukah', 'hanukkiah'],
  outline: [
    ...[0.11, 0.22, 0.33, 0.44].map((r): Piece => ({ arc: [0.5, 0.59, r, 180, 360], width: 0.03 })),
    { line: [[0.5, 0.62], [0.5, 0.07]], width: 0.04 },
    { line: [[0.3, 0.05], [0.7, 0.05]], width: 0.045 },
    ...candles,
  ],
  motion: { kind: 'signal', parts: ['middle', 'flame1', 'flame2', 'flame3', 'flame4'], seconds: 3, low: 0.45 },
};
