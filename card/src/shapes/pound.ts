import type { Shape } from './shape';

export const pound: Shape = {
  id: 'pound',
  label: 'Pound',
  family: 'money',
  keywords: ['pound sterling', 'pounds sterling', 'british pound', 'british pounds', 'the pound', 'quid', 'pence', 'bank of england'],
  except: ['the pound cake', 'the pound sign', 'at the pound'],
  outline: [
    // The hook and the stem, and the foot.
    { arc: [0.56, 0.7, 0.23, 15, 180], ry: 0.24, width: 0.075 },
    { line: [[0.33, 0.7], [0.36, 0.45], [0.35, 0.26], [0.28, 0.14], [0.18, 0.07]], width: 0.075 },
    { line: [[0.18, 0.07], [0.82, 0.07], [0.84, 0.19]], width: 0.075 },
    { line: [[0.18, 0.46], [0.66, 0.46]], width: 0.065 },
  ],
  motion: { kind: 'sway', seconds: 3.6, degrees: 45 },
};
