import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const TIP: XY = [0.35, 0.68];

export const cursor: Shape = {
  id: 'cursor',
  label: 'Cursor',
  family: 'data',
  keywords: ['cursor', 'cursors', 'double click', 'right click', 'left click', 'click the button', 'click the link'],
  outline: [
    {
      line: [TIP, [0.35, 0.12], [0.485, 0.245], [0.58, 0.03], [0.685, 0.075], [0.59, 0.285], [0.77, 0.285], TIP],
      width: 0.045,
      weight: 1.3,
    },
    // The marks of a click, round the tip.
    ...[0, 45, 90, 135, 180, 225].map(
      (degrees): Piece => ({ line: [around(TIP, 0.13, degrees), around(TIP, 0.28, degrees)], width: 0.036, part: 'click' }),
    ),
  ],
  motion: { kind: 'signal', parts: ['click'], seconds: 1.6, low: 0.1 },
};
