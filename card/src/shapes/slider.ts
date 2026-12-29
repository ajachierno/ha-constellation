import { disc } from './draw';
import type { Piece, Shape } from './shape';

const ROWS = [[0.82, 0.68, 'top'], [0.5, 0.3, 'middle'], [0.18, 0.58, 'bottom']] as const;

export const slider: Shape = {
  id: 'slider',
  label: 'Slider controls',
  family: 'tools',
  keywords: ['slider controls', 'slider control', 'equaliser', 'sound settings', 'audio settings', 'bass and treble'],
  outline: ROWS.flatMap(([y, x, part]): Piece[] => [
    { line: [[0.03, y], [0.97, y]], width: 0.042 },
    { fill: disc(x, y, 0.06), part },
    { arc: [x, y, 0.09, 0, 360], width: 0.036, weight: 1.3, part },
  ]),
  motion: [
    { kind: 'shift', part: 'top', seconds: 3.6, x: -0.3 },
    { kind: 'shift', part: 'middle', seconds: 4.4, x: 0.36 },
    { kind: 'shift', part: 'bottom', seconds: 5.2, x: -0.24 },
  ],
};
