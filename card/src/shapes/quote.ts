import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A curve from `a` to `b`, drawn towards `pull`. */
const curve = (a: XY, pull: XY, b: XY): XY[] =>
  Array.from({ length: 13 }, (_, i): XY => {
    const t = i / 12;
    const [p, q, r] = [(1 - t) ** 2, 2 * t * (1 - t), t * t];
    return [a[0] * p + pull[0] * q + b[0] * r, a[1] * p + pull[1] * q + b[1] * r];
  });

/** One mark: a round foot with a tail curling up to the right. */
const mark = (x: number): Piece[] => {
  const foot: XY = [x, 0.35];
  const edge: XY[] = [
    ...Array.from({ length: 19 }, (_, i) => around(foot, 0.19, 85 - i * 14.7)),
    ...curve([x - 0.19, 0.36], [x - 0.19, 0.8], [x + 0.15, 0.87]),
    ...curve([x + 0.15, 0.76], [x - 0.01, 0.71], around(foot, 0.19, 85)),
  ];
  return [{ line: edge, width: 0.045 }, { fill: edge, weight: 0.25 }];
};

export const quote: Shape = {
  id: 'quote',
  label: 'Quotation marks',
  family: 'media',
  keywords: ['quote of the day', 'famous quote', 'famous quotes', 'quotation', 'quotations', 'quotation marks', 'inspirational quote', 'in the words of', 'once said', 'famously said'],
  weak: ['quote', 'quotes', 'quoted'],
  outline: [...mark(0.25), ...mark(0.73)],
  motion: { kind: 'pulse', seconds: 2.6, amount: 0.05 },
};
