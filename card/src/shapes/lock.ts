import { rounded } from './draw';
import type { Shape } from './shape';

export const lock: Shape = {
  id: 'lock',
  label: 'Padlock',
  family: 'home',
  keywords: ['lock', 'locked', 'unlock', 'password', 'sign-in', 'security'],
  weak: ['secure'],
  except: ['lock in', 'lock it in', 'lock that in', 'locked in', 'security of'],
  outline: [
    { line: rounded(0.18, 0.04, 0.82, 0.54, 0.06), width: 0.045 },
    { arc: [0.5, 0.34, 0.055, 0, 360], width: 0.035, weight: 1.4 },
    { line: [[0.5, 0.29], [0.5, 0.17]], width: 0.04, weight: 1.4 },
    { line: [[0.31, 0.54], [0.31, 0.68]], width: 0.05, part: 'shackle' },
    { arc: [0.5, 0.68, 0.19, 180, 0], width: 0.05, part: 'shackle' },
    { line: [[0.69, 0.68], [0.69, 0.54]], width: 0.05, part: 'shackle' },
  ],
  // Up and open, then shut again.
  motion: { kind: 'shift', part: 'shackle', seconds: 3.4, y: 0.1 },
};
