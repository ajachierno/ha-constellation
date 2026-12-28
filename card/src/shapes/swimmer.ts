import type { Piece, Shape, XY } from './shape';

/** Water, a row of round waves from side to side. */
const wave = (y: number): XY[] =>
  Array.from({ length: 49 }, (_, i) => [0.04 + (i / 48) * 0.92, y + 0.035 * Math.cos((i / 48) * Math.PI * 6)]);

export const swimmer: Shape = {
  id: 'swimmer',
  label: 'Swimmer',
  family: 'good news',
  keywords: ['swim', 'swimming'],
  outline: [
    { arc: [0.76, 0.55, 0.095, 0, 360], width: 0.045 },
    // The body, and an arm coming over.
    { line: [[0.08, 0.42], [0.34, 0.49], [0.58, 0.58]], width: 0.06 },
    { line: [[0.58, 0.58], [0.4, 0.79], [0.68, 0.87]], width: 0.06 },
    ...[0.29, 0.14].map((y, i): Piece => ({ line: wave(y), width: 0.042, part: `wave${i + 1}` })),
 ],
  motion: [
    { kind: 'bob', part: 'wave1', seconds: 2.6, x: 0.03 },
    { kind: 'bob', part: 'wave2', seconds: 3.4, x: -0.03 },
 ],
};
