import { disc } from './draw';
import type { Shape } from './shape';

export const bucket: Shape = {
  id: 'bucket',
  label: 'Bucket',
  family: 'home',
  keywords: ['bucket', 'buckets', 'pail', 'mop', 'mopping', 'mop the floor', 'car wash', 'wash the car'],
  except: ['bucket list'],
  outline: [
    { arc: [0.5, 0.62, 0.39, 0, 360], ry: 0.09, width: 0.042 },
    { line: [[0.11, 0.62], [0.21, 0.1]], width: 0.048 },
    { line: [[0.89, 0.62], [0.79, 0.1]], width: 0.048 },
    { arc: [0.5, 0.1, 0.29, 180, 360], ry: 0.065, width: 0.045 },
    { arc: [0.5, 0.42, 0.35, 188, 352], ry: 0.08, width: 0.022 },
    // The wire handle, with a grip.
    { arc: [0.5, 0.62, 0.39, 0, 180], ry: 0.34, width: 0.03 },
    { line: [[0.41, 0.955], [0.59, 0.955]], width: 0.06, weight: 1.3 },
    { fill: disc(0.11, 0.62, 0.035) },
    { fill: disc(0.89, 0.62, 0.035) },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 12 },
};
