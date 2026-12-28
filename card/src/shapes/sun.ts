import { around } from './draw';
import type { Piece, Shape } from './shape';

const rays = Array.from({ length: 10 }, (_, i): Piece => ({
  line: [around([0.5, 0.5], 0.31, i * 36), around([0.5, 0.5], 0.46, i * 36)],
  width: 0.04,
  part: 'rays',
}));

export const sun: Shape = {
  id: 'sun',
  label: 'Sun',
  family: 'weather',
  keywords: ['sunny', 'sunshine'],
  weak: ['weather', 'forecast', 'clear'],
  outline: [{ arc: [0.5, 0.5, 0.21, 0, 360], width: 0.06, weight: 1.3 }, ...rays],
  motion: { kind: 'pulse', part: 'rays', seconds: 2.4, amount: 0.07 },
};
