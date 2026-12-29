import { mirrored } from './draw';
import type { Shape } from './shape';

export const detective: Shape = {
  id: 'detective',
  label: 'Detective',
  family: 'data',
  keywords: ['mystery', 'mysteries', 'murder mystery', 'whodunit', 'sleuth', 'sleuths', 'private eye', 'private investigator', 'detective story', 'detective stories', 'detective novel', 'deerstalker'],
  except: ['mystery meat', 'mystery box'],
  outline: [
    // The cap, with a peak at each end.
    { arc: [0.5, 0.58, 0.29, 0, 180], ry: 0.29, width: 0.044 },
    ...mirrored([[0.35, 0.53], [0.21, 0.57], [0.1, 0.54], [0.03, 0.42], [0.17, 0.43], [0.35, 0.48]], { width: 0.04 }),
    // Its ear flaps, tied over the top.
    { line: [[0.5, 0.86], [0.38, 0.73], [0.35, 0.6], [0.36, 0.48], [0.5, 0.45], [0.64, 0.48], [0.65, 0.6], [0.62, 0.73], [0.5, 0.86]], width: 0.034 },
    // Tweed.
    ...mirrored([[0.23, 0.68], [0.36, 0.66]], { width: 0.02 }),
    ...mirrored([[0.29, 0.57], [0.33, 0.8]], { width: 0.02 }),
    { line: [[0.36, 0.64], [0.64, 0.64]], width: 0.02 },
    { line: [[0.37, 0.55], [0.63, 0.55]], width: 0.02 },
    { line: [[0.45, 0.46], [0.45, 0.78]], width: 0.02 },
    { line: [[0.55, 0.46], [0.55, 0.78]], width: 0.02 },
    ...mirrored([[0.5, 0.88], [0.42, 0.95], [0.38, 0.9], [0.5, 0.88]], { width: 0.026 }),
    // The magnifying glass.
    { arc: [0.45, 0.22, 0.15, 0, 360], width: 0.044, part: 'glass' },
    { arc: [0.45, 0.22, 0.09, 110, 175], width: 0.022, part: 'glass' },
    { line: [[0.575, 0.14], [0.74, 0.04]], width: 0.065, weight: 1.4, part: 'glass' },
  ],
  motion: [
    { kind: 'bob', part: 'glass', seconds: 3, x: 0.08 },
    { kind: 'sway', seconds: 6, degrees: 16 },
  ],
};
