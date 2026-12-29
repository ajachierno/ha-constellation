import type { Shape, XY } from './shape';

const TILT = (16 * Math.PI) / 180;
/** Part of an oval on the tilted disc, `down` from its top, between two angles in degrees. */
const oval = (wide: number, high: number, down = 0, from = 0, to = 360): XY[] =>
  Array.from({ length: 37 }, (_, i): XY => {
    const a = ((from + ((to - from) * i) / 36) * Math.PI) / 180;
    const [x, y] = [wide * Math.cos(a), high * Math.sin(a) - down];
    return [0.58 + x * Math.cos(TILT) - y * Math.sin(TILT), 0.6 + x * Math.sin(TILT) + y * Math.cos(TILT)];
  });

export const frisbee: Shape = {
  id: 'frisbee',
  label: 'Frisbee',
  family: 'good news',
  keywords: ['frisbee', 'frisbees', 'ultimate frisbee', 'flying disc', 'disc golf', 'frisbee golf'],
  outline: [
    // The top, its ridges, and the lip below.
    { line: oval(0.38, 0.17), width: 0.044 },
    { line: oval(0.27, 0.11), width: 0.026 },
    { line: oval(0.12, 0.05), width: 0.024 },
    { line: [...oval(0.38, 0.17, 0, 180, 181).slice(0, 1), ...oval(0.38, 0.17, 0.09, 180, 360), ...oval(0.38, 0.17, 0, 360, 361).slice(0, 1)], width: 0.044 },
    // The air behind it.
    { line: [[0.03, 0.42], [0.09, 0.3], [0.2, 0.22]], width: 0.03, part: 'air' },
    { line: [[0.05, 0.24], [0.13, 0.14], [0.25, 0.08]], width: 0.03, part: 'air' },
    { line: [[0.3, 0.19], [0.44, 0.17], [0.56, 0.19]], width: 0.03, part: 'air' },
  ],
  motion: [
    { kind: 'bob', seconds: 2.6, y: 0.03 },
    { kind: 'rock', seconds: 2.6, degrees: 8 },
  ],
};
