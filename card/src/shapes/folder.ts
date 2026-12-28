import type { Shape } from './shape';

export const folder: Shape = {
  id: 'folder',
  label: 'Folder',
  family: 'data',
  keywords: ['folder', 'folders', 'directory', 'filing cabinet', 'my files', 'your files'],
  outline: [
    // The back with its tab, then the front, a little open.
    { line: [[0.04, 0.13], [0.04, 0.82], [0.08, 0.86], [0.34, 0.86], [0.43, 0.75], [0.84, 0.75], [0.87, 0.72], [0.87, 0.58]], width: 0.045 },
    { line: [[0.04, 0.13], [0.17, 0.58], [0.98, 0.58], [0.86, 0.13], [0.04, 0.13]], width: 0.045, part: 'front' },
  ],
  motion: { kind: 'flap', part: 'front', hinge: 0.13, seconds: 3.6, degrees: 40 },
};
