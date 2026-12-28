import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const [CX, CY, ARM, HALF] = [0.5, 0.72, 0.14, 0.048];
const CROSS: XY[] = ([
  [-HALF, ARM], [HALF, ARM], [HALF, HALF], [ARM, HALF], [ARM, -HALF], [HALF, -HALF], [HALF, -ARM],
  [-HALF, -ARM], [-HALF, -HALF], [-ARM, -HALF], [-ARM, HALF], [-HALF, HALF], [-HALF, ARM],
] as const).map(([x, y]) => [CX + x, CY + y]);

export const hospital: Shape = {
  id: 'hospital',
  label: 'Hospital',
  family: 'travel',
  keywords: ['hospital', 'hospitals', 'emergency room', 'urgent care', 'clinic', 'surgery'],
  outline: [
    { line: [[0.27, 0.05], [0.27, 0.95], [0.73, 0.95], [0.73, 0.05]], width: 0.042 },
    ...mirrored([[0.27, 0.56], [0.04, 0.56], [0.04, 0.05]], { width: 0.042 }),
    { line: [[0.02, 0.05], [0.98, 0.05]], width: 0.042 },
    { line: CROSS, width: 0.032, weight: 1.3, part: 'cross' },
    { fill: CROSS, weight: 0.6, part: 'cross' },
    { line: [[0.41, 0.05], [0.41, 0.28], [0.59, 0.28], [0.59, 0.05]], width: 0.032 },
    { line: [[0.5, 0.05], [0.5, 0.28]], width: 0.02 },
    ...[0.38, 0.18].flatMap((y): Piece[] => mirrored([[0.11, y], [0.11, y + 0.09], [0.2, y + 0.09], [0.2, y], [0.11, y]], { width: 0.024 })),
  ],
  motion: { kind: 'pulse', part: 'cross', centre: [CX, CY], seconds: 1.6, amount: 0.14 },
};
