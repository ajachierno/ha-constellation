import type { Shape } from './shape';

export const funnel: Shape = {
  id: 'funnel',
  label: 'Funnel',
  family: 'data',
  keywords: ['funnel', 'funnels', 'narrow it down', 'narrowed it down', 'filtered out', 'filter out'],
  weak: ['filter', 'filtered'],
  outline: [
    { arc: [0.5, 0.86, 0.44, 0, 360], ry: 0.1, width: 0.042 },
    { line: [[0.06, 0.86], [0.42, 0.46], [0.42, 0.24]], width: 0.045 },
    { line: [[0.94, 0.86], [0.58, 0.46], [0.58, 0.3]], width: 0.045 },
    { line: [[0.42, 0.24], [0.58, 0.3]], width: 0.04 },
    { line: [[0.5, 0.18], [0.5, 0.13]], width: 0.05, weight: 1.5, part: 'drop1' },
    { line: [[0.5, 0.07], [0.5, 0.02]], width: 0.05, weight: 1.5, part: 'drop2' },
  ],
  motion: { kind: 'fall', parts: ['drop2', 'drop1'], seconds: 1.8, distance: 0.1 },
};
