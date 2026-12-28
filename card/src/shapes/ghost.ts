import { disc } from './draw';
import type { Shape, XY } from './shape';

const hem = Array.from({ length: 37 }, (_, i): XY => [0.15 + (i / 36) * 0.7, 0.11 - 0.065 * Math.cos((i / 36) * Math.PI * 6)]);

export const ghost: Shape = {
  id: 'ghost',
  label: 'Ghost',
  family: 'home',
  keywords: ['ghost', 'ghosts', 'haunted', 'haunted house', 'spooky', 'scary movie', 'boo'],
  outline: [
    { arc: [0.5, 0.61, 0.35, 0, 180], width: 0.05 },
    { line: [[0.15, 0.61], ...hem, [0.85, 0.61]], width: 0.05 },
    { fill: disc(0.37, 0.64, 0.065), weight: 1.4 },
    { fill: disc(0.63, 0.64, 0.065), weight: 1.4 },
    { arc: [0.5, 0.45, 0.06, 0, 360], ry: 0.08, width: 0.035, weight: 1.3 },
  ],
  motion: [
    { kind: 'bob', seconds: 3.4, y: 0.04 },
    { kind: 'rock', seconds: 4.6, degrees: 6 },
  ],
};
