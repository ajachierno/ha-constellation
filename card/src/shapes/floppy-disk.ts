import type { Shape } from './shape';

export const floppyDisk: Shape = {
  id: 'floppy-disk',
  label: 'Floppy disk',
  family: 'data',
  keywords: ['floppy disk', 'floppy disks', 'floppy', 'diskette', 'save the file', 'saved the file', 'file is saved'],
  outline: [
    { line: [[0.1, 0.05], [0.9, 0.05], [0.95, 0.1], [0.95, 0.77], [0.77, 0.95], [0.1, 0.95], [0.05, 0.9], [0.05, 0.1], [0.1, 0.05]], width: 0.048 },
    // The metal shutter, with its slot.
    { line: [[0.26, 0.95], [0.26, 0.64], [0.7, 0.64], [0.7, 0.95]], width: 0.036 },
    { line: [[0.58, 0.87], [0.58, 0.72]], width: 0.06, weight: 1.3 },
    // The label.
    { line: [[0.2, 0.05], [0.2, 0.48], [0.8, 0.48], [0.8, 0.05]], width: 0.036 },
    { line: [[0.31, 0.35], [0.69, 0.35]], width: 0.028 },
    { line: [[0.31, 0.21], [0.69, 0.21]], width: 0.028 },
  ],
  motion: { kind: 'sway', seconds: 4, degrees: 22 },
};
