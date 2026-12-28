import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

const bands = [0.18, 0.4, 0.62].map((y, i): Piece => ({
  arc: [0.5, y, 0.36, 180, 360],
  ry: 0.13,
  width: 0.042,
  part: `band${i + 1}`,
}));

export const database: Shape = {
  id: 'database',
  label: 'Database',
  family: 'data',
  keywords: ['database', 'databases', 'recorder', 'hard drives', 'disk space', 'storage space'],
  weak: ['storage'],
  outline: [
    { arc: [0.5, 0.83, 0.36, 0, 360], ry: 0.13, width: 0.042 },
    ...mirrored([[0.14, 0.83], [0.14, 0.18]], { width: 0.042 }),
    ...bands,
  ],
  motion: { kind: 'signal', parts: ['band1', 'band2', 'band3'], seconds: 2.8, low: 0.25 },
};
