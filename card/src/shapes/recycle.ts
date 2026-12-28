import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.42];
/** The three corners of the triangle the arrows chase each other round. */
const corner = (i: number): XY => around(MIDDLE, 0.56, 90 - i * 120);
const between = ([ax, ay]: XY, [bx, by]: XY, t: number): XY => [ax + (bx - ax) * t, ay + (by - ay) * t];

/** One arrow: up one side, over the corner, and on to the middle of the next side. */
const arrow = (i: number): Piece[] => {
  const [before, at, after] = [corner(i - 1), corner(i), corner(i + 1)];
  const neck = between(at, after, 0.34);
  const tip = between(at, after, 0.51);
  const [dx, dy] = [(tip[1] - neck[1]) * 0.72, (neck[0] - tip[0]) * 0.72];
  const head: XY[] = [[neck[0] + dx, neck[1] + dy], tip, [neck[0] - dx, neck[1] - dy], [neck[0] + dx, neck[1] + dy]];
  return [
    { line: [between(before, at, 0.62), between(before, at, 0.84), between(at, after, 0.16), neck], width: 0.085, weight: 1.3, part: 'arrows' },
    { line: head, width: 0.03, part: 'arrows' },
    { fill: head, weight: 0.8, part: 'arrows' },
  ];
};

export const recycle: Shape = {
  id: 'recycle',
  label: 'Recycling',
  family: 'home',
  keywords: ['recycle', 'recycling', 'recycled', 'recycling bin', 'recycling day'],
  outline: [0, 1, 2].flatMap(arrow),
  motion: { kind: 'hands', pivot: MIDDLE, turns: { arrows: 9 } },
};
