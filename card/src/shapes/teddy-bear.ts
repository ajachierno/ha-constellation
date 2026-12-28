import { disc } from './draw';
import type { Piece, Shape } from './shape';

/** The ear, eye, arm and foot of one side. */
const side = (sign: 1 | -1): Piece[] => {
  const x = (out: number) => 0.5 + sign * out;
  const turned = (from: number, to: number): [number, number] => (sign === 1 ? [from, to] : [180 - from, 180 - to]);
  return [
    { arc: [x(0.19), 0.88, 0.09, ...turned(-55, 170)], width: 0.04 },
    { fill: disc(x(0.085), 0.74, 0.026), weight: 2 },
    { line: [[x(0.17), 0.5], [x(0.25), 0.485], [x(0.32), 0.44], [x(0.365), 0.385], [x(0.375), 0.335], [x(0.35), 0.3], [x(0.31), 0.3], [x(0.24), 0.35]], width: 0.04 },
    { arc: [x(0.23), 0.14, 0.115, 0, 360], width: 0.04 },
    { fill: disc(x(0.23), 0.14, 0.04), weight: 1.2 },
 ];
};

export const teddyBear: Shape = {
  id: 'teddy-bear',
  label: 'Teddy bear',
  family: 'home',
  keywords: ['teddy bear', 'teddy bears', 'teddy', 'stuffed animal', 'stuffed animals', 'toys', 'toy box', 'playroom'],
  outline: [
    { arc: [0.5, 0.71, 0.225, 0, 360], ry: 0.205, width: 0.044, weight: 1.2 },
    ...side(1),
    ...side(-1),
    // The muzzle and nose.
    { arc: [0.5, 0.635, 0.085, 0, 360], ry: 0.065, width: 0.026 },
    { fill: disc(0.5, 0.66, 0.027), weight: 1.8 },
    // The body, between the arms and feet.
    { arc: [0.5, 0.3, 0.235, 58, -20], ry: 0.24, width: 0.042 },
    { arc: [0.5, 0.3, 0.235, 122, 200], ry: 0.24, width: 0.042 },
    { arc: [0.5, 0.3, 0.235, 242, 298], ry: 0.24, width: 0.042 },
 ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 8 },
};
