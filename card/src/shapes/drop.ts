import type { Shape } from './shape';

export const drop: Shape = {
  id: 'drop',
  label: 'Water drop',
  family: 'home',
  keywords: ['water', 'leak', 'leaking'],
  weak: ['drip', 'pipe'],
  except: ['water under the bridge'],
  outline: [
    { line: [[0.238, 0.485], [0.5, 0.96]], width: 0.05 },
    { arc: [0.5, 0.34, 0.3, 151, 389], width: 0.05 },
    { line: [[0.762, 0.485], [0.5, 0.96]], width: 0.05 },
    // A glint.
    { arc: [0.5, 0.34, 0.18, 185, 255], width: 0.035 },
  ],
  motion: { kind: 'bob', seconds: 3, y: 0.035 },
};
