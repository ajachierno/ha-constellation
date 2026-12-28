import { rounded } from './draw';
import type { Shape, XY } from './shape';

const [COS, SIN] = [Math.cos(Math.PI / 6), Math.sin(Math.PI / 6)];
/** Drawn upright about the middle, then leaned over. */
const lean = (points: readonly XY[]): XY[] => points.map(([x, y]): XY => [0.55 + (x * COS - y * SIN) * 0.96, 0.46 + (x * SIN + y * COS) * 0.96]);

export const hammer: Shape = {
  id: 'hammer',
  label: 'Hammer',
  family: 'tools',
  keywords: ['hammer', 'hammers', 'hammering', 'handyman', 'hang the picture', 'hang a picture'],
  weak: ['nail', 'nails'],
  outline: [
    // The claw on the left, the face on the right.
    {
      line: lean([
        ...([[0.3, 0.17], [0.3, 0.45], [0.18, 0.45], [0.15, 0.41], [-0.05, 0.41], [-0.17, 0.39], [-0.28, 0.32], [-0.36, 0.19]] as const),
        ...([[-0.25, 0.25], [-0.15, 0.26], [-0.06, 0.22], [0.15, 0.22], [0.18, 0.17], [0.3, 0.17]] as const),
      ]),
      width: 0.045,
      weight: 1.2,
    },
    { line: lean([[-0.04, 0.22], [-0.04, -0.12]]), width: 0.04 },
    { line: lean([[0.08, 0.22], [0.08, -0.12]]), width: 0.04 },
    { line: lean(rounded(-0.055, -0.5, 0.095, -0.12, 0.05)), width: 0.045 },
  ],
  motion: { kind: 'rock', seconds: 1.8, degrees: 18 },
};
