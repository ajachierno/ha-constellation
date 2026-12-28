import { disc, mirrored } from './draw';
import type { Shape } from './shape';

export const spider: Shape = {
  id: 'spider',
  label: 'Spider',
  family: 'home',
  keywords: ['spider', 'spiders', 'spider web', 'spider webs', 'cobweb', 'cobwebs', 'tarantula'],
  outline: [
    // Head down on its thread.
    { line: [[0.5, 0.99], [0.5, 0.7]], width: 0.018 },
    { arc: [0.5, 0.51, 0.16, 0, 360], ry: 0.19, width: 0.042 },
    { arc: [0.5, 0.22, 0.1, 0, 360], width: 0.04 },
    { fill: disc(0.46, 0.19, 0.022), weight: 2.4 },
    { fill: disc(0.54, 0.19, 0.022), weight: 2.4 },
    { line: [[0.44, 0.58], [0.5, 0.51], [0.44, 0.44], [0.56, 0.44], [0.5, 0.51], [0.56, 0.58], [0.44, 0.58]], width: 0.022 },
    ...mirrored([[0.38, 0.4], [0.2, 0.68], [0.1, 0.92]], { width: 0.03 }),
    ...mirrored([[0.39, 0.34], [0.14, 0.52], [0.03, 0.72]], { width: 0.03 }),
    ...mirrored([[0.4, 0.28], [0.14, 0.34], [0.04, 0.16]], { width: 0.03 }),
    ...mirrored([[0.42, 0.22], [0.25, 0.2], [0.2, 0.03]], { width: 0.03 }),
  ],
  motion: { kind: 'bob', seconds: 3.4, y: 0.04 },
};
