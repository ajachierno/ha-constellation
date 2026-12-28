import type { Shape } from './shape';

export const magnifier: Shape = {
  id: 'magnifier',
  label: 'Magnifying glass',
  family: 'data',
  keywords: ['search', 'searching', 'look up'],
  weak: ['find'],
  except: ['search my memory'],
  outline: [
    { arc: [0.4, 0.6, 0.3, 0, 360], width: 0.055 },
    { line: [[0.63, 0.37], [0.93, 0.07]], width: 0.1, weight: 1.5 },
    { arc: [0.4, 0.6, 0.19, 100, 165], width: 0.035 },
  ],
  // A figure of eight, as if over a page.
  motion: [
    { kind: 'bob', seconds: 5, x: 0.06 },
    { kind: 'bob', seconds: 2.5, y: 0.03 },
  ],
};
