import type { Shape } from './shape';

export const signpost: Shape = {
  id: 'signpost',
  label: 'Signpost',
  family: 'travel',
  keywords: ['signpost', 'signposts', 'crossroads', 'turn left', 'turn right', 'nearby places', 'points of interest', 'sightseeing', 'tourist attractions'],
  outline: [
    { line: [[0.5, 0.97], [0.5, 0.89]], width: 0.06 },
    { line: [[0.16, 0.68], [0.78, 0.68], [0.95, 0.785], [0.78, 0.89], [0.16, 0.89], [0.16, 0.68]], width: 0.045, part: 'right' },
    { line: [[0.28, 0.785], [0.7, 0.785]], width: 0.032, part: 'right' },
    { line: [[0.5, 0.68], [0.5, 0.6]], width: 0.06 },
    { line: [[0.84, 0.39], [0.22, 0.39], [0.05, 0.495], [0.22, 0.6], [0.84, 0.6], [0.84, 0.39]], width: 0.045, part: 'left' },
    { line: [[0.3, 0.495], [0.72, 0.495]], width: 0.032, part: 'left' },
    { line: [[0.5, 0.39], [0.5, 0.05]], width: 0.06 },
    { line: [[0.3, 0.04], [0.7, 0.04]], width: 0.045 },
  ],
  motion: [
    { kind: 'bob', part: 'right', seconds: 3, x: 0.02 },
    { kind: 'bob', part: 'left', seconds: 3.6, x: 0.02 },
  ],
};
