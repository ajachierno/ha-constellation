import type { Piece, Shape, XY } from './shape';

const steam = ([[0.08, 0.66], [0.5, 0.72], [0.92, 0.66]] as const).map(([x, y], i): Piece => ({
  line: Array.from({ length: 13 }, (_, step): XY => [x + 0.03 * Math.sin((step * Math.PI) / 6), y + step * 0.019]),
  width: 0.034,
  part: `steam${i + 1}`,
}));
/** Two people at the far side, in up to their shoulders. */
const bathers = [0.29, 0.71].flatMap((x): Piece[] => [
  { arc: [x, 0.84, 0.075, 0, 360], width: 0.036 },
  { arc: [x, 0.62, 0.125, 4, 176], ry: 0.11, width: 0.036 },
]);
const bubbles = ([[0.3, 0.51, 0.03], [0.44, 0.46, 0.035], [0.57, 0.53, 0.03], [0.7, 0.48, 0.035]] as const).map(
  ([x, y, radius]): Piece => ({ arc: [x, y, radius, 0, 360], width: 0.02, part: 'bubbles' }),
);
/** The gaps between the staves, down from the rim's near edge. */
const staves = [0.24, 0.41, 0.59, 0.76].map((x): Piece => {
  const drop = 0.13 * Math.sqrt(1 - ((x - 0.5) / 0.45) ** 2);
  return { line: [[x, 0.5 - drop], [x, 0.18 - drop]], width: 0.026 };
});

export const hotTub: Shape = {
  id: 'hot-tub',
  label: 'Hot tub',
  family: 'home',
  keywords: ['hot tub', 'hot tubs', 'jacuzzi', 'whirlpool', 'the spa', 'sauna'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], ry: 0.13, width: 0.045 },
    { line: [[0.05, 0.5], [0.05, 0.18]], width: 0.045 },
    { line: [[0.95, 0.5], [0.95, 0.18]], width: 0.045 },
    { arc: [0.5, 0.18, 0.45, 180, 360], ry: 0.13, width: 0.045 },
    ...staves,
    ...bathers,
    ...bubbles,
    ...steam,
  ],
  motion: [
    { kind: 'fall', parts: ['steam1', 'steam3', 'steam2'], seconds: 3.2, distance: -0.08 },
    { kind: 'bob', part: 'bubbles', seconds: 1.4, y: 0.015 },
  ],
};
