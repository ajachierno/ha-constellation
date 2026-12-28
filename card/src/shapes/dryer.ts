import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const DRUM: XY = [0.5, 0.32];
/** Hot air, off the top. */
const heat = [0.28, 0.5, 0.72].map((x, i): Piece => ({
  line: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((step): XY => [x + 0.03 * Math.sin((step * Math.PI) / 4), 0.77 + step * 0.023]),
  width: 0.034,
  part: `heat${i + 1}`,
}));
const shirt: XY[] = ([
  [-0.045, 0.1], [-0.15, 0.05], [-0.115, -0.02], [-0.075, 0], [-0.075, -0.12], [0.075, -0.12], [0.075, 0],
  [0.115, -0.02], [0.15, 0.05], [0.045, 0.1], [0, 0.07], [-0.045, 0.1],
] as const).map(([x, y]) => [DRUM[0] + x, DRUM[1] + y]);

export const dryer: Shape = {
  id: 'dryer',
  label: 'Dryer',
  family: 'home',
  keywords: ['dryer', 'dryers', 'tumble dryer', 'clothes dryer', 'drying cycle', 'lint trap', 'lint filter'],
  except: ['hair dryer', 'hair dryers', 'blow dryer'],
  outline: [
    { line: rounded(0.1, 0.03, 0.9, 0.71, 0.05), width: 0.045 },
    { arc: [...DRUM, 0.23, 0, 360], width: 0.05 },
    { arc: [0.8, 0.62, 0.03, 0, 360], width: 0.026 },
    { line: [[0.18, 0.62], [0.32, 0.62]], width: 0.03 },
    // A shirt, tumbling.
    { line: shirt, width: 0.028, weight: 1.3, part: 'shirt' },
    ...heat,
  ],
  motion: [
    { kind: 'hands', pivot: DRUM, turns: { shirt: 3.2 } },
    { kind: 'fall', parts: ['heat1', 'heat3', 'heat2'], seconds: 2.8, distance: -0.06 },
  ],
};
