import { around, disc } from './draw';
import type { Shape, XY } from './shape';

const HUB: XY = [0.36, 0.77];
/** The toothed wheel that grips the rim of the can. */
const cog = Array.from({ length: 41 }, (_, i): XY => around(HUB, i % 4 < 2 ? 0.125 : 0.085, i * 9));

export const canOpener: Shape = {
  id: 'can-opener',
  label: 'Can opener',
  family: 'home',
  keywords: ['can opener', 'can openers', 'tin opener', 'tin openers', 'canned food', 'canned goods', 'can of beans', 'can of soup', 'can of tomatoes', 'bottle opener'],
  outline: [
    { line: cog, width: 0.032, part: 'wheel' },
    { fill: disc(HUB[0], HUB[1], 0.025) },
    // The head, and the two long handles that part below it.
    { arc: [HUB[0], HUB[1], 0.2, -50, 230], width: 0.042 },
    { line: [[0.23, 0.617], [0.18, 0.12], [0.2, 0.05], [0.26, 0.03], [0.32, 0.06], [0.33, 0.13], [0.36, 0.52]], width: 0.042 },
    { line: [[0.36, 0.52], [0.5, 0.12], [0.55, 0.06], [0.62, 0.06], [0.66, 0.12], [0.65, 0.19], [0.49, 0.617]], width: 0.042 },
    // The key at the side that turns the wheel.
    { line: [[0.56, 0.77], [0.76, 0.77]], width: 0.05 },
    { arc: [0.82, 0.87, 0.06, 0, 360], ry: 0.1, width: 0.038 },
    { arc: [0.82, 0.67, 0.06, 0, 360], ry: 0.1, width: 0.038 },
  ],
  motion: { kind: 'hands', pivot: HUB, turns: { wheel: 6 } },
};
