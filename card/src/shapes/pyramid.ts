import type { Piece, Shape, XY } from './shape';

const TOP: XY = [0.46, 0.9];
const LEFT: XY = [0.03, 0.2];
const FRONT: XY = [0.62, 0.08];
const RIGHT: XY = [0.97, 0.26];
/** The point `t` of the way from the top down to a corner. */
const down = (corner: XY, t: number): XY => [TOP[0] + (corner[0] - TOP[0]) * t, TOP[1] + (corner[1] - TOP[1]) * t];

export const pyramid: Shape = {
  id: 'pyramid',
  label: 'Pyramid',
  family: 'travel',
  keywords: ['pyramid', 'pyramids', 'ancient egypt', 'egypt', 'egyptian', 'pharaoh', 'pharaohs', 'sphinx'],
  except: ['pyramid scheme', 'food pyramid'],
  outline: [
    { line: [TOP, LEFT, FRONT, RIGHT, TOP], width: 0.042 },
    { line: [TOP, FRONT], width: 0.038 },
    // The courses of stone, round both faces.
    ...[0.3, 0.48, 0.66, 0.83].map((t): Piece => ({ line: [down(LEFT, t), down(FRONT, t), down(RIGHT, t)], width: 0.02 })),
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 24 },
};
