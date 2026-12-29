import type { Piece, Shape, XY } from './shape';

const [CX, CY, LOOP] = [0.71, 0.44, 0.24];
const GROUND = 0.05;
/** The height of the track: level at the top, then down into the foot of the loop. */
const hill = (x: number): number => {
  const foot = CY - LOOP;
  const down = Math.min(1, Math.max(0, (x - 0.24) / 0.36));
  return foot + (0.7 - foot) * Math.cos((down * Math.PI) / 2) ** 2;
};
const track = Array.from({ length: 33 }, (_, i): XY => {
  const x = 0.03 + (i / 32) * (CX - 0.03);
  return [x, hill(x)];
});
const post = (x: number): Piece => ({ line: [[x, hill(x)], [x, GROUND]], width: 0.022 });
/** A car on the track at `x`, square to the slope, with a rider in it. */
const car = (x: number): Piece[] => {
  const slope = Math.atan2(hill(x + 0.02) - hill(x - 0.02), 0.04);
  const at = (along: number, up: number): XY => [
    x + along * Math.cos(slope) - up * Math.sin(slope),
    hill(x) + along * Math.sin(slope) + up * Math.cos(slope),
  ];
  const [hx, hy] = at(0, 0.18);
  return [
    { line: [at(-0.055, 0.04), at(-0.055, 0.115), at(0.055, 0.115), at(0.055, 0.04), at(-0.055, 0.04)], width: 0.026, part: 'cars' },
    { arc: [hx, hy, 0.03, 0, 360], width: 0.024, part: 'cars' },
  ];
};

export const rollerCoaster: Shape = {
  id: 'roller-coaster',
  label: 'Roller coaster',
  family: 'good news',
  keywords: ['roller coaster', 'roller coasters', 'rollercoaster', 'theme park', 'theme parks', 'amusement park', 'amusement parks', 'disneyland', 'disney world'],
  outline: [
    { line: [...track, [0.97, CY - LOOP]], width: 0.044, weight: 1.2 },
    { arc: [CX, CY, LOOP, 0, 360], width: 0.044, weight: 1.2 },
    ...[0.06, 0.17, 0.28, 0.39].map(post),
    { line: [[0.03, GROUND], [0.97, GROUND]], width: 0.03 },
    ...car(0.09),
    ...car(0.21),
    ...car(0.325),
  ],
  motion: { kind: 'shift', part: 'cars', seconds: 2.4, x: 0.02, y: -0.012 },
};
