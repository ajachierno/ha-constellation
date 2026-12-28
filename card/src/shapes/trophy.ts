import { mirrored } from './draw';
import type { Shape } from './shape';

export const trophy: Shape = {
  id: 'trophy',
  label: 'Trophy',
  family: 'good news',
  keywords: ['won', 'winner', 'champion', 'new record'],
  weak: ['win', 'record'],
  // The weather's.
  except: ['record high', 'record highs', 'record low', 'record lows', 'new record high', 'new record low'],
  outline: [
    { line: [[0.24, 0.93], [0.76, 0.93]], width: 0.045 },
    { arc: [0.5, 0.93, 0.26, 180, 360], ry: 0.5, width: 0.045 },
    ...mirrored([[0.25, 0.85], [0.08, 0.85], [0.07, 0.72], [0.14, 0.61], [0.29, 0.58]], { width: 0.035 }),
    { line: [[0.5, 0.43], [0.5, 0.22]], width: 0.07 },
    { line: [[0.34, 0.2], [0.66, 0.2]], width: 0.035 },
    { line: [[0.27, 0.07], [0.27, 0.13], [0.73, 0.13], [0.73, 0.07], [0.27, 0.07]], width: 0.03 },
  ],
  motion: { kind: 'sway', seconds: 7, degrees: 28 },
};
