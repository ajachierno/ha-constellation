import type { Shape } from './shape';

export const upload: Shape = {
  id: 'upload',
  label: 'Upload',
  family: 'data',
  keywords: ['upload', 'uploads', 'uploaded', 'uploading', 'upload speed', 'upload speeds'],
  outline: [
    // The tray is the one of the download shape, and the arrow goes the other way.
    { line: [[0.5, 0.25], [0.5, 0.84]], width: 0.055, part: 'arrow' },
    { line: [[0.28, 0.63], [0.5, 0.85], [0.72, 0.63]], width: 0.055, part: 'arrow' },
    { line: [[0.08, 0.34], [0.08, 0.13], [0.13, 0.08], [0.87, 0.08], [0.92, 0.13], [0.92, 0.34]], width: 0.055 },
  ],
  motion: { kind: 'shift', part: 'arrow', seconds: 2, y: 0.11 },
};
