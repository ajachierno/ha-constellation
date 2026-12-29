import type { Shape } from './shape';

export const bloodDrop: Shape = {
  id: 'blood-drop',
  label: 'Blood drop',
  family: 'data',
  keywords: ['blood', 'blood type', 'blood types', 'blood donation', 'donate blood', 'blood drive', 'blood test', 'blood tests', 'blood sugar', 'bleeding'],
  except: ['blood orange', 'blood oranges', 'in cold blood'],
  outline: [
    { line: [[0.21, 0.485], [0.5, 0.97]], width: 0.05 },
    { arc: [0.5, 0.34, 0.31, 152, 388], width: 0.05 },
    { line: [[0.79, 0.485], [0.5, 0.97]], width: 0.05 },
    // The cross.
    {
      line: [
        [0.45, 0.52], [0.55, 0.52], [0.55, 0.41], [0.66, 0.41], [0.66, 0.31], [0.55, 0.31], [0.55, 0.2], [0.45, 0.2],
        [0.45, 0.31], [0.34, 0.31], [0.34, 0.41], [0.45, 0.41], [0.45, 0.52],
      ],
      width: 0.034,
      part: 'cross',
    },
  ],
  motion: { kind: 'pulse', part: 'cross', centre: [0.5, 0.36], seconds: 1.6, amount: 0.14 },
};
