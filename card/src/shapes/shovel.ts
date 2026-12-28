import type { Shape, XY } from './shape';

const [COS, SIN] = [Math.cos(-Math.PI / 5), Math.sin(-Math.PI / 5)];
/** Drawn upright about the middle, then leaned over to the right. */
const lean = (points: readonly XY[]): XY[] => points.map(([x, y]): XY => [0.5 + (x * COS - y * SIN) * 0.95, 0.5 + (x * SIN + y * COS) * 0.95]);

export const shovel: Shape = {
  id: 'shovel',
  label: 'Shovel',
  family: 'tools',
  keywords: ['shovel', 'shovels', 'shoveling', 'shovelling', 'snow shovel', 'spade', 'digging'],
  weak: ['dig'],
  outline: [
    // The grip.
    { line: lean([[0, 0.4], [-0.1, 0.48], [-0.1, 0.56], [0.1, 0.56], [0.1, 0.48], [0, 0.4]]), width: 0.042 },
    { line: lean([[0, 0.4], [0, -0.06]]), width: 0.055, weight: 1.3 },
    // The blade, to a point.
    {
      line: lean([
        ...([[-0.17, -0.06], [0.17, -0.06], [0.175, -0.28], [0.13, -0.42], [0.07, -0.51], [0, -0.58]] as const),
        ...([[-0.07, -0.51], [-0.13, -0.42], [-0.175, -0.28], [-0.17, -0.06]] as const),
      ]),
      width: 0.048,
      weight: 1.2,
    },
    { line: lean([[0, -0.06], [0, -0.28]]), width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 14 },
};
