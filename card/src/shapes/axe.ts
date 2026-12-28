import type { Shape, XY } from './shape';

const [COS, SIN] = [Math.cos(-Math.PI / 6), Math.sin(-Math.PI / 6)];
/** Drawn upright about the middle, then leaned over to the right. */
const lean = (points: readonly XY[]): XY[] => points.map(([x, y]): XY => [0.5 + (x * COS - y * SIN) * 0.86, 0.44 + (x * SIN + y * COS) * 0.86]);

export const axe: Shape = {
  id: 'axe',
  label: 'Axe',
  family: 'tools',
  keywords: ['axe', 'axes', 'hatchet', 'chop wood', 'chopping wood', 'split wood', 'lumberjack'],
  weak: ['chop'],
  outline: [
    // The handle, with a knob at the foot, then the head with its edge to the left.
    { line: lean([[-0.045, 0.12], [-0.045, -0.42], [-0.07, -0.52], [0.07, -0.52], [0.045, -0.42], [0.045, 0.12]]), width: 0.04 },
    { line: lean([[-0.045, 0.4], [-0.045, 0.5], [0.045, 0.5], [0.045, 0.4]]), width: 0.04 },
    {
      line: lean([
        ...([[0.12, 0.4], [-0.08, 0.4], [-0.2, 0.44], [-0.32, 0.54], [-0.38, 0.4], [-0.4, 0.26], [-0.38, 0.12], [-0.32, -0.02]] as const),
        ...([[-0.2, 0.08], [-0.08, 0.12], [0.12, 0.12], [0.12, 0.4]] as const),
     ]),
      width: 0.048,
      weight: 1.2,
    },
    // The ground edge.
    { line: lean([[-0.26, 0.42], [-0.31, 0.26], [-0.26, 0.1]]), width: 0.022 },
 ],
  motion: { kind: 'rock', seconds: 2.2, degrees: 18 },
};
