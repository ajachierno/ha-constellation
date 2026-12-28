import { around } from './draw';
import type { Shape, XY } from './shape';

// A handset, drawn level and then turned to lean back, facing its sound.
const turned = ([x, y]: XY): XY => {
  const [dx, dy] = [x - 0.5, y - 0.4];
  return [0.45 - (dx + dy) * Math.SQRT1_2, 0.45 + (dx - dy) * Math.SQRT1_2];
};
const bow = (radius: number, from: number, to: number) =>
  Array.from({ length: 25 }, (_, i) => around([0.5, 0.1], radius, from + ((to - from) * i) / 24));
const right: XY[] = [[0.99, 0.42], [1, 0.27], [0.94, 0.18], [0.72, 0.21], [0.67, 0.29], [0.7, 0.41]];
const left = right.map(([x, y]): XY => [1 - x, y]).reverse();
const outline = [...bow(0.56, 142, 38), ...right, ...bow(0.42, 58, 122), ...left];

export const phone: Shape = {
  id: 'phone',
  label: 'Phone',
  family: 'mail',
  keywords: ['phone call', 'missed call', 'missed a call', 'text message', 'voicemail'],
  weak: ['call', 'ring'],
  except: ['call it', 'call that', 'call this', 'call them'],
  outline: [
    { line: [...outline, outline[0]!].map(turned), width: 0.045, weight: 1.2 },
    { fill: outline.map(turned), weight: 0.12 },
    { arc: [0.5, 0.5, 0.2, 10, 80], width: 0.035 },
    { arc: [0.5, 0.5, 0.36, 10, 80], width: 0.035 },
  ],
  motion: { kind: 'rock', seconds: 1.8, degrees: 14 },
};
