import type { Shape, XY } from './shape';

const [COS, SIN] = [Math.cos(-Math.PI / 6), Math.sin(-Math.PI / 6)];
/** Drawn upright about the middle, then leaned over to the right. */
const lean = (points: readonly XY[]): XY[] => points.map(([x, y]): XY => [0.5 + x * COS - y * SIN, 0.525 + x * SIN + y * COS]);

export const paintbrush: Shape = {
  id: 'paintbrush',
  label: 'Paintbrush',
  family: 'tools',
  keywords: ['paintbrush', 'paint brush', 'paintbrushes', 'painted'],
  weak: ['paint', 'brush'],
  outline: [
    // The handle.
    {
      line: lean([
        ...([[-0.14, 0.1], [-0.06, 0.18], [-0.045, 0.28], [-0.065, 0.42], [-0.05, 0.5], [0, 0.53]] as const),
        ...([[0.05, 0.5], [0.065, 0.42], [0.045, 0.28], [0.06, 0.18], [0.14, 0.1]] as const),
     ]),
      width: 0.042,
    },
    // The metal band.
    { line: lean([[-0.2, 0.1], [0.2, 0.1], [0.2, -0.08], [-0.2, -0.08], [-0.2, 0.1]]), width: 0.04 },
    // The bristles.
    { line: lean([[-0.19, -0.08], [-0.21, -0.45], [-0.1, -0.475], [0, -0.48], [0.1, -0.475], [0.21, -0.45], [0.19, -0.08]]), width: 0.04 },
    { line: lean([[-0.095, -0.16], [-0.1, -0.38]]), width: 0.022 },
    { line: lean([[0, -0.16], [0, -0.42]]), width: 0.022 },
    { line: lean([[0.095, -0.16], [0.1, -0.38]]), width: 0.022 },
 ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 16 },
};
