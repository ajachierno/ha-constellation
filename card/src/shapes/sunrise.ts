import { around } from './draw';
import type { Piece, Shape } from './shape';

const rays = [18, 54, 90, 126, 162].map((angle): Piece => ({
  line: [around([0.5, 0.36], 0.31, angle), around([0.5, 0.36], 0.46, angle)],
  width: 0.04,
  part: 'sun',
}));

export const sunrise: Shape = {
  id: 'sunrise',
  label: 'Sunrise',
  family: 'time',
  keywords: ['sunrise'],
  weak: ['morning', 'today', 'early'],
  outline: [
    { arc: [0.5, 0.36, 0.22, 0, 180], width: 0.055, weight: 1.2, part: 'sun' },
    ...rays,
    { line: [[0.02, 0.33], [0.98, 0.33]], width: 0.035 },
    { line: [[0.18, 0.22], [0.82, 0.22]], width: 0.03 },
    { line: [[0.34, 0.11], [0.66, 0.11]], width: 0.03 },
  ],
  motion: { kind: 'grow', parts: ['sun'], base: 0.36, seconds: 5 },
};
