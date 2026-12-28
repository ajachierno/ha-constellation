import { around } from './draw';
import type { Shape, XY } from './shape';

const bend = (centre: XY, radius: number, from: number, to: number): XY[] =>
  Array.from({ length: 13 }, (_, i) => around(centre, radius, from + ((to - from) * i) / 12));
const [COS, SIN] = [Math.cos(-Math.PI / 7), Math.sin(-Math.PI / 7)];
/** Drawn upright about the middle, then leaned over. */
const lean = (points: readonly XY[]): XY[] => points.map(([x, y]): XY => [0.5 + x * COS - y * SIN, 0.5 + x * SIN + y * COS]);

export const paperclip: Shape = {
  id: 'paperclip',
  label: 'Paperclip',
  family: 'mail',
  keywords: ['paperclip', 'paper clip', 'paper clips', 'attachment', 'attachments', 'attached file', 'attached a file'],
  weak: ['attached', 'attach'],
  outline: [
    // One wire with three bends.
    {
      line: lean([
        [-0.21, 0.16],
        ...bend([0, -0.28], 0.21, 180, 360),
        ...bend([0.045, 0.32], 0.165, 0, 180),
        ...bend([-0.005, -0.2], 0.115, 180, 360),
        [0.11, 0.2],
      ]),
      width: 0.05,
    },
  ],
  motion: { kind: 'rock', seconds: 3.6, degrees: 7 },
};
