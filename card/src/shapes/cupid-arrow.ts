import type { Shape, XY } from './shape';

const heart = Array.from({ length: 49 }, (_, i): XY => {
  const t = (i / 48) * Math.PI * 2;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return [0.5 + (16 * Math.sin(t) ** 3) / 50, 0.53 + y / 46];
});
/** A place by how far it is along the arrow, from 0 at the tail to 1 at the tip, and how far to its left. */
const at = (along: number, side = 0): XY => [0.05 + along * 0.91 - side * 0.6, 0.15 + along * 0.7 + side * 0.8];

export const cupidArrow: Shape = {
  id: 'cupid-arrow',
  label: 'Heart and arrow',
  family: 'good news',
  keywords: [
    ...['cupid', "cupid's arrow", 'valentine', 'valentines', "valentine's day", 'be my valentine'],
    ...['lovestruck', 'love at first sight', 'head over heels', 'madly in love'],
  ],
  outline: [
    { line: heart, width: 0.05, part: 'heart' },
    { fill: heart, weight: 0.05, part: 'heart' },
    // The arrow, hidden where it is inside the heart.
    { line: [at(0), at(0.29)], width: 0.036 },
    { line: [at(0.82), at(1)], width: 0.036 },
    { line: [at(0.87, 0.1), at(1), at(0.87, -0.1)], width: 0.04, weight: 1.2 },
    ...[0.06, 0.12, 0.18].flatMap((along) => [
      { line: [at(along), at(along - 0.05, 0.08)], width: 0.028 },
      { line: [at(along), at(along - 0.05, -0.08)], width: 0.028 },
    ]),
  ],
  motion: { kind: 'pulse', part: 'heart', centre: [0.5, 0.52], seconds: 1.4, amount: 0.05 },
};
