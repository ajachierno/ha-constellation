import { disc } from './draw';
import type { Piece, Shape } from './shape';

/** A track at the back, a turned-up ski at the front, and snow. */
export const snowmobile: Shape = {
  id: 'snowmobile',
  label: 'Snowmobile',
  family: 'travel',
  keywords: ['snowmobile', 'snowmobiles', 'snowmobiling', 'snowmobiler', 'snowmobile trail', 'snowmobile trails', 'snow machine'],
  outline: [
    { line: [[0.12, 0.14], [0.04, 0.2], [0.05, 0.29], [0.12, 0.33], [0.46, 0.33], [0.56, 0.24], [0.52, 0.14], [0.12, 0.14]], width: 0.042 },
    ...[0.15, 0.29, 0.43].map((x): Piece => ({ arc: [x, 0.235, 0.042, 0, 360], width: 0.024 })),
    { line: [[0.02, 0.5], [0.1, 0.42], [0.5, 0.42]], width: 0.04 },
    { line: [[0.02, 0.5], [0.06, 0.56], [0.36, 0.54], [0.46, 0.64], [0.62, 0.64], [0.84, 0.52], [0.92, 0.42], [0.84, 0.35], [0.5, 0.35]], width: 0.042 },
    { line: [[0.66, 0.62], [0.52, 0.87]], width: 0.036, weight: 1.2 },
    { line: [[0.48, 0.64], [0.42, 0.75], [0.35, 0.75]], width: 0.034, weight: 1.2 },
    { fill: [[0.74, 0.47], [0.82, 0.47], [0.85, 0.42], [0.75, 0.42]], weight: 1.4 },
    { line: [[0.72, 0.35], [0.76, 0.15]], width: 0.034 },
    { line: [[0.82, 0.35], [0.77, 0.15]], width: 0.026 },
    { line: [[0.58, 0.13], [0.86, 0.13], [0.94, 0.16], [0.98, 0.24]], width: 0.045, weight: 1.2 },
    { line: [[0.02, 0.05], [0.98, 0.05]], width: 0.026 },
    ...[[0.14, 0.86], [0.3, 0.92], [0.78, 0.88], [0.92, 0.74]].map(([x, y], i): Piece => ({ fill: disc(x!, y!, 0.028), weight: 1.6, part: `flake${(i % 2) + 1}` })),
  ],
  motion: [
    { kind: 'fall', parts: ['flake1', 'flake2'], seconds: 2.2, distance: 0.09 },
    { kind: 'rock', seconds: 2, degrees: 3 },
  ],
};
