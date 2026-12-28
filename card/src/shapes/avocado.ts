import { around, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const [LOW, HIGH]: [XY, XY] = [[0.5, 0.37], [0.5, 0.8]];
/** A pear: a wide circle below and a narrow one above, joined by the lines that touch both. */
function pear(wide: number, narrow: number, width: number): Piece[] {
  const lean = (Math.asin((wide - narrow) / (HIGH[1] - LOW[1])) * 180) / Math.PI;
  return [
    { arc: [...LOW, wide, 180 - lean, 360 + lean], width },
    { arc: [...HIGH, narrow, lean, 180 - lean], width },
    ...mirrored([around(LOW, wide, lean), around(HIGH, narrow, lean)], { width }),
  ];
}

export const avocado: Shape = {
  id: 'avocado',
  label: 'Avocado',
  family: 'home',
  keywords: ['avocado', 'avocados', 'guacamole', 'avocado toast'],
  outline: [
    // The skin, the flesh and the stone.
    ...pear(0.33, 0.155, 0.045),
    ...pear(0.25, 0.08, 0.024),
    { arc: [0.5, 0.36, 0.14, 0, 360], width: 0.042, weight: 1.3, part: 'stone' },
    { arc: [0.5, 0.36, 0.075, 100, 170], width: 0.026, part: 'stone' },
  ],
  motion: [
    { kind: 'rock', seconds: 3.4, degrees: 9 },
    { kind: 'pulse', part: 'stone', centre: [0.5, 0.36], seconds: 2.4, amount: 0.07 },
  ],
};
