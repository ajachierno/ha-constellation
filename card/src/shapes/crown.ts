import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const POINTS: readonly XY[] = [[0.07, 0.7], [0.5, 0.84], [0.93, 0.7]];

export const crown: Shape = {
  id: 'crown',
  label: 'Crown',
  family: 'good news',
  keywords: ['crown', 'crowns', 'crowned', 'royal', 'royalty', 'the king', 'the queen', 'king charles', 'princess'],
  except: ['crown molding', 'crown moulding', 'dental crown'],
  outline: [
    { line: [[0.17, 0.32], [0.07, 0.65], [0.31, 0.48], [0.5, 0.78], [0.69, 0.48], [0.93, 0.65], [0.83, 0.32]], width: 0.048, weight: 1.3 },
    // The band.
    { line: [[0.17, 0.32], [0.83, 0.32], [0.81, 0.14], [0.19, 0.14], [0.17, 0.32]], width: 0.042 },
    ...POINTS.map(([x, y]): Piece => ({ fill: disc(x, y, 0.052), weight: 1.6 })),
    // Its jewels.
    ...[0.32, 0.5, 0.68].map((x, i): Piece => ({ fill: disc(x, 0.23, 0.035), weight: 1.8, part: `jewel${i + 1}` })),
  ],
  motion: [
    { kind: 'signal', parts: ['jewel1', 'jewel2', 'jewel3'], seconds: 1.8, low: 0.3 },
    { kind: 'sway', seconds: 6, degrees: 26 },
  ],
};
