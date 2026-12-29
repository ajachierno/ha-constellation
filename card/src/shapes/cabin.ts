import { disc, mirrored } from './draw';
import type { Piece, Shape } from './shape';

const LOGS = [0.1, 0.2, 0.3, 0.4];

export const cabin: Shape = {
  id: 'cabin',
  label: 'Log cabin',
  family: 'travel',
  keywords: ['cabin', 'cabins', 'log cabin', 'log cabins', 'cottage', 'cottages', 'ski lodge', 'lakehouse', 'lake house'],
  except: ['cabin fever', 'cabin pressure', 'cabin air filter', 'cottage cheese'],
  outline: [
    { line: [[0.03, 0.44], [0.5, 0.82], [0.97, 0.44]], width: 0.05 },
    { line: [[0.12, 0.45], [0.88, 0.45]], width: 0.03 },
    // The ends of the logs, at both corners, and the gaps between them.
    ...LOGS.flatMap((y): Piece[] => [0.14, 0.86].map((x) => ({ arc: [x, y, 0.046, 0, 360], width: 0.026 }))),
    ...[0.15, 0.25].flatMap((y) => mirrored([[0.2, y], [0.41, y]], { width: 0.022 })),
    { line: [[0.2, 0.35], [0.8, 0.35]], width: 0.022 },
    { line: [[0.41, 0.05], [0.41, 0.35]], width: 0.032 },
    { line: [[0.59, 0.05], [0.59, 0.35]], width: 0.032 },
    { line: [[0.06, 0.04], [0.94, 0.04]], width: 0.04 },
    { arc: [0.5, 0.59, 0.06, 0, 360], width: 0.028 },
    // The chimney and its smoke.
    { line: [[0.69, 0.68], [0.69, 0.82], [0.81, 0.82], [0.81, 0.58]], width: 0.034 },
    { fill: disc(0.76, 0.88, 0.024), weight: 1.8, part: 'puff1' },
    { fill: disc(0.83, 0.925, 0.032), weight: 1.5, part: 'puff2' },
    { fill: disc(0.92, 0.95, 0.04), weight: 1.2, part: 'puff3' },
  ],
  motion: { kind: 'signal', parts: ['puff1', 'puff2', 'puff3'], seconds: 2.8, low: 0.15 },
};
