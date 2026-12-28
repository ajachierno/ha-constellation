import { around, disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.45];
/** One tail feather, pointing out at `turn` degrees. */
const feather = (turn: number): Piece => ({
  line: ([[0.24, -8], [0.38, -13], [0.45, -11], [0.485, -5], [0.485, 5], [0.45, 11], [0.38, 13], [0.24, 8]] as const).map(([out, off]) => around(MIDDLE, out, turn + off)),
  width: 0.032,
  part: 'tail',
});

export const turkey: Shape = {
  id: 'turkey',
  label: 'Turkey',
  family: 'home',
  keywords: ['turkey', 'turkeys', 'thanksgiving', 'thanksgiving dinner', 'roast turkey'],
  except: ['turkey sandwich', 'cold turkey', 'in turkey', 'to turkey'],
  outline: [
    ...[-15, 15, 45, 75, 105, 135, 165, 195].map(feather),
    // The head and the body in one, like a skittle.
    ...mirrored([[0.5, 0.7], [0.44, 0.685], [0.4, 0.64], [0.395, 0.58], [0.42, 0.51], [0.36, 0.46], [0.3, 0.38], [0.285, 0.28], [0.32, 0.19], [0.4, 0.14], [0.5, 0.125]], { width: 0.042 }),
    { fill: disc(0.46, 0.635, 0.019), weight: 4 },
    { fill: disc(0.54, 0.635, 0.019), weight: 4 },
    { fill: [[0.455, 0.59], [0.545, 0.59], [0.5, 0.52]], weight: 3 },
    // The wattle under its beak, and the wings.
    { line: [[0.52, 0.53], [0.55, 0.47], [0.52, 0.42], [0.5, 0.46], [0.51, 0.53]], width: 0.022, weight: 1.4 },
    ...mirrored([[0.36, 0.4], [0.4, 0.29], [0.36, 0.21]], { width: 0.026 }),
    ...mirrored([[0.43, 0.13], [0.43, 0.04], [0.36, 0.03]], { width: 0.03, weight: 1.3 }),
  ],
  motion: { kind: 'pulse', part: 'tail', centre: MIDDLE, seconds: 2.4, amount: 0.05 },
};
