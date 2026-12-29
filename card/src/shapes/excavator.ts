import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** Most of the picture is its bent arm and the toothed bucket. */
export const excavator: Shape = {
  id: 'excavator',
  label: 'Excavator',
  family: 'tools',
  keywords: ['excavator', 'excavators', 'digger', 'diggers', 'mechanical digger', 'backhoe', 'backhoes', 'excavation', 'excavating', 'digging a trench'],
  except: ['gold digger', 'gold diggers'],
  outline: [
    { line: rounded(0.04, 0.08, 0.56, 0.28, 0.099), width: 0.042 },
    ...[0.15, 0.3, 0.45].map((x): Piece => ({ arc: [x, 0.18, 0.04, 0, 360], width: 0.024 })),
    { line: [[0.03, 0.34], [0.03, 0.54], [0.22, 0.54], [0.22, 0.78], [0.38, 0.78], [0.46, 0.54], [0.5, 0.34], [0.03, 0.34]], width: 0.04 },
    { line: [[0.28, 0.54], [0.28, 0.71], [0.35, 0.71], [0.4, 0.54], [0.28, 0.54]], width: 0.02 },
    { line: [[0.48, 0.44], [0.6, 0.86], [0.7, 0.92]], width: 0.05, weight: 1.2, part: 'arm' },
    { line: [[0.66, 0.92], [0.88, 0.52]], width: 0.046, weight: 1.2, part: 'arm' },
    { line: [[0.55, 0.62], [0.72, 0.84]], width: 0.02, part: 'arm' },
    { line: [[0.9, 0.52], [0.96, 0.42], [0.95, 0.3], [0.86, 0.24], [0.76, 0.26], [0.7, 0.32], [0.84, 0.42], [0.9, 0.52]], width: 0.038, weight: 1.3, part: 'arm' },
    ...[[0.7, 0.32], [0.74, 0.27], [0.8, 0.25]].map(([x, y]): Piece => ({ line: [[x!, y!], [x! - 0.04, y! - 0.06]], width: 0.022, weight: 1.5, part: 'arm' })),
  ],
  motion: { kind: 'bob', part: 'arm', seconds: 3, y: 0.035 },
};
