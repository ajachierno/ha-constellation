import { around } from './draw';
import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];

export const peace: Shape = {
  id: 'peace',
  label: 'Peace sign',
  family: 'good news',
  keywords: ['peace', 'peaceful', 'peace and quiet', 'peace sign'],
  except: ['peace of mind'],
  outline: [
    { arc: [...MIDDLE, 0.44, 0, 360], width: 0.07 },
    { line: [[0.5, 0.94], [0.5, 0.06]], width: 0.065 },
    { line: [MIDDLE, around(MIDDLE, 0.44, 225)], width: 0.065 },
    { line: [MIDDLE, around(MIDDLE, 0.44, 315)], width: 0.065 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 34 },
};
