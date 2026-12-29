import { disc } from './draw';
import type { Shape, XY } from './shape';

const LEAN = (28 * Math.PI) / 180;
/** Drawn level from its lower left corner, then tilted. */
const at = (x: number, y: number): XY => [
  0.2 + x * Math.cos(LEAN) - y * Math.sin(LEAN),
  0.2 + x * Math.sin(LEAN) + y * Math.cos(LEAN),
];

/** A block of rubber in a card sleeve, with the crumbs it leaves. */
export const eraser: Shape = {
  id: 'eraser',
  label: 'Eraser',
  family: 'tools',
  keywords: ['eraser', 'erasers', 'pencil eraser', 'rubbed out', 'rub it out', 'erase the board'],
  outline: [
    // The rubber end, worn round.
    { line: [at(0.3, 0), at(0.08, 0), at(0.02, 0.03), at(0, 0.09), at(0, 0.21), at(0.03, 0.27), at(0.09, 0.3), at(0.3, 0.3)], width: 0.042, part: 'eraser' },
    // The sleeve.
    { line: [at(0.3, -0.02), at(0.74, -0.02), at(0.74, 0.32), at(0.3, 0.32), at(0.3, -0.02)], width: 0.045, weight: 1.2, part: 'eraser' },
    { line: [at(0.42, -0.02), at(0.42, 0.32)], width: 0.028, part: 'eraser' },
    { line: [at(0.62, -0.02), at(0.62, 0.32)], width: 0.028, part: 'eraser' },
    // The top of the block, which gives it thickness.
    { line: [at(0.09, 0.3), at(0.2, 0.42), at(0.4, 0.42)], width: 0.03, part: 'eraser' },
    { line: [at(0.3, 0.32), at(0.4, 0.44), at(0.83, 0.44), at(0.83, 0.1), at(0.74, -0.02)], width: 0.034, part: 'eraser' },
    { line: [at(0.74, 0.32), at(0.83, 0.44)], width: 0.03, part: 'eraser' },
    // A pencil line, gone where it has been rubbed, and the crumbs.
    { line: [[0.42, 0.09], [0.5, 0.15], [0.56, 0.07], [0.64, 0.15], [0.7, 0.07], [0.78, 0.15], [0.84, 0.07], [0.94, 0.13]], width: 0.026 },
    ...([[0.08, 0.09], [0.17, 0.13], [0.25, 0.07], [0.33, 0.11]] as const).map(([x, y]) => ({ fill: disc(x, y, 0.02), weight: 2 })),
  ],
  motion: { kind: 'bob', part: 'eraser', seconds: 1.3, x: 0.025 },
};
