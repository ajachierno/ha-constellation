import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const HOOK: XY = [0.5, 0.67];
/** Stripes round the hook, slanted, by the angle where each starts on the inside. */
const bent = [8, 48, 88, 128].map((degrees): Piece => ({ line: [around(HOOK, 0.14, degrees), around(HOOK, 0.31, degrees + 22)], width: 0.05 }));
const straight = [0.12, 0.27, 0.42, 0.57].map((y): Piece => ({ line: [[0.64, y - 0.05], [0.81, y + 0.05]], width: 0.05 }));

export const candyCane: Shape = {
  id: 'candy-cane',
  label: 'Candy cane',
  family: 'good news',
  keywords: ['candy cane', 'candy canes', 'peppermint', 'peppermints', 'peppermint stick'],
  outline: [
    { arc: [...HOOK, 0.31, 0, 180], width: 0.036 },
    { arc: [...HOOK, 0.14, 0, 180], width: 0.036 },
    { line: [[0.81, 0.67], [0.81, 0.1], [0.785, 0.045], [0.725, 0.025], [0.665, 0.045], [0.64, 0.1], [0.64, 0.67]], width: 0.036 },
    { line: [[0.19, 0.67], [0.19, 0.59], [0.215, 0.535], [0.275, 0.515], [0.335, 0.535], [0.36, 0.59], [0.36, 0.67]], width: 0.036 },
    ...bent,
    ...straight,
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 10 },
};
