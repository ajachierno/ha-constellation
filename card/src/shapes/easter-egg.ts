import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const TALL = 0.46;
/** Half the width of the egg at height `y`: wider below the middle than above. */
const half = (y: number): number => {
  const up = (y - 0.5) / TALL;
  return 0.355 * Math.sqrt(Math.max(0, 1 - up * up)) * (1 - 0.17 * up);
};
const shell = Array.from({ length: 73 }, (_, i): XY => {
  const t = (i / 72) * Math.PI * 2;
  const y = 0.5 + TALL * Math.cos(t);
  return [0.5 + Math.sign(Math.sin(t)) * half(y), y];
});
const band = (y: number): Piece => ({ line: [[0.5 - half(y), y], [0.5 + half(y), y]], width: 0.028 });
const zigzag = Array.from({ length: 9 }, (_, i): XY => [0.5 + (i / 4 - 1) * half(0.48), i % 2 ? 0.54 : 0.42]);

export const easterEgg: Shape = {
  id: 'easter-egg',
  label: 'Easter egg',
  family: 'good news',
  keywords: ['easter egg', 'easter eggs', 'easter', 'egg hunt', 'easter bunny', 'easter sunday'],
  outline: [
    { line: shell, width: 0.05 },
    band(0.62),
    { line: zigzag, width: 0.035 },
    band(0.34),
    ...([[0.5, 0.79], [0.38, 0.71], [0.62, 0.71], [0.32, 0.23], [0.5, 0.2], [0.68, 0.23]] as const).map(([x, y]): Piece => ({ fill: disc(x, y, 0.036), weight: 2 })),
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 14 },
};
