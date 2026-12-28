import { rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const [X, Y, DOOR] = [0.5, 0.4, 0.27];
/** The water's top, from one side of the glass to the other. */
const wave = Array.from({ length: 17 }, (_, i): XY => [X - 0.19 + i * 0.02375, Y - 0.02 + 0.03 * Math.sin((i * Math.PI) / 4)]);
const bubbles = ([[0.42, 0.51, 0.03], [0.55, 0.54, 0.04], [0.5, 0.28, 0.03], [0.61, 0.31, 0.022]] as const).map(
  ([x, y, radius], i): Piece => ({ arc: [x, y, radius, 0, 360], width: 0.02, weight: 1.3, part: `bubble${i + 1}` }),
);

export const washingMachine: Shape = {
  id: 'washing-machine',
  label: 'Washing machine',
  family: 'home',
  keywords: ['washing machine', 'washing machines', 'washer', 'washers', 'laundry', 'wash cycle', 'spin cycle', 'load of washing'],
  except: ['pressure washer', 'power washer', 'laundry room'],
  outline: [
    { line: rounded(0.09, 0.04, 0.91, 0.96, 0.06), width: 0.045 },
    { line: [[0.09, 0.77], [0.91, 0.77]], width: 0.032 },
    // The soap drawer and the dial.
    { line: rounded(0.17, 0.82, 0.42, 0.91, 0.02), width: 0.024 },
    { arc: [0.77, 0.865, 0.045, 0, 360], width: 0.028 },
    // The round door, half full.
    { arc: [X, Y, DOOR, 0, 360], width: 0.05 },
    { arc: [X, Y, 0.2, 0, 360], width: 0.022 },
    { line: wave, width: 0.034, weight: 1.3, part: 'water' },
    ...bubbles,
  ],
  motion: [
    { kind: 'bob', seconds: 1.8, y: 0.02, part: 'water' },
    { kind: 'fall', parts: ['bubble3', 'bubble1', 'bubble4', 'bubble2'], seconds: 2.4, distance: -0.05 },
  ],
};
