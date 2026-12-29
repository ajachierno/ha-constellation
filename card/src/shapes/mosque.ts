import { mirrored } from './draw';
import type { Shape } from './shape';

export const mosque: Shape = {
  id: 'mosque',
  label: 'Mosque',
  family: 'travel',
  keywords: ['mosque', 'mosques', 'minaret', 'minarets', 'ramadan', 'eid', 'call to prayer', 'prayer times'],
  outline: [
    // The dome, which swells out and comes to a point.
    ...mirrored([[0.31, 0.4], [0.27, 0.46], [0.265, 0.53], [0.29, 0.6], [0.35, 0.66], [0.43, 0.71], [0.48, 0.75], [0.5, 0.81]], { width: 0.04 }),
    // The crescent on it.
    { arc: [0.5, 0.9, 0.068, 50, 310], width: 0.03, weight: 1.5 },
    // The hall.
    { line: [[0.25, 0.04], [0.25, 0.4], [0.75, 0.4], [0.75, 0.04]], width: 0.038 },
    { line: [[0.41, 0.04], [0.41, 0.2], [0.44, 0.26], [0.5, 0.31], [0.56, 0.26], [0.59, 0.2], [0.59, 0.04]], width: 0.032 },
    // A minaret to each side.
    ...mirrored([[0.06, 0.04], [0.06, 0.68], [0.115, 0.84], [0.17, 0.68], [0.17, 0.04]], { width: 0.034 }),
    ...mirrored([[0.03, 0.56], [0.2, 0.56]], { width: 0.034 }),
    { line: [[0.02, 0.04], [0.98, 0.04]], width: 0.042 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 22 },
};
