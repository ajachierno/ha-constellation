import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const WHEEL: XY = [0.5, 0.74];

export const valve: Shape = {
  id: 'valve',
  label: 'Valve',
  family: 'home',
  keywords: ['valve', 'valves', 'shutoff', 'water main', 'water valve'],
  outline: [
    // The pipe, with a flange at each end and the body of the valve in the middle.
    { line: [[0.09, 0.32], [0.32, 0.32], [0.4, 0.42], [0.6, 0.42], [0.68, 0.32], [0.91, 0.32]], width: 0.04 },
    { line: [[0.09, 0.12], [0.32, 0.12], [0.4, 0.03], [0.6, 0.03], [0.68, 0.12], [0.91, 0.12]], width: 0.04 },
    { line: [[0.05, 0.04], [0.05, 0.4]], width: 0.06 },
    { line: [[0.95, 0.04], [0.95, 0.4]], width: 0.06 },
    { line: [[0.5, 0.43], [0.5, 0.5]], width: 0.07 },
    // The handwheel on its stem.
    { arc: [...WHEEL, 0.22, 0, 360], width: 0.05, part: 'wheel' },
    ...[0, 60, 120].map((turn): Piece => ({ line: [around(WHEEL, 0.2, turn), around(WHEEL, 0.2, turn + 180)], width: 0.03, part: 'wheel' })),
    { fill: disc(0.5, 0.74, 0.055), weight: 1.8, part: 'wheel' },
  ],
  // Shut, a rest, and open again.
  motion: { kind: 'acts', seconds: 5, acts: { wheel: { turn: [[0.2, 0], [2, -200], [2.7, -200], [4.6, 0]], pivot: WHEEL } } },
};
