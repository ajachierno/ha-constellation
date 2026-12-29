import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.3];
const ticks = Array.from({ length: 11 }, (_, i): Piece => {
  const turn = 15 + i * 15;
  return { line: [around(MIDDLE, 0.46, turn), around(MIDDLE, turn % 45 ? 0.4 : 0.35, turn)], width: 0.024 };
});

export const protractor: Shape = {
  id: 'protractor',
  label: 'Protractor',
  family: 'tools',
  keywords: ['protractor', 'protractors', 'right angle', 'right angles', 'acute angle', 'obtuse angle', 'measure the angle', 'measure angles', 'degree angle'],
  outline: [
    { arc: [...MIDDLE, 0.46, 0, 180], width: 0.045, weight: 1.2 },
    { line: [[0.04, 0.3], [0.04, 0.2], [0.96, 0.2], [0.96, 0.3]], width: 0.045 },
    ...ticks,
    // The opening, and the mark at the centre.
    { arc: [...MIDDLE, 0.25, 0, 180], width: 0.03 },
    { line: [[0.25, 0.3], [0.75, 0.3]], width: 0.03 },
    { line: [[0.5, 0.2], [0.5, 0.37]], width: 0.024 },
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 10 },
};
