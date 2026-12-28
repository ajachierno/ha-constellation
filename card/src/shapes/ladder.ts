import type { Piece, Shape, XY } from './shape';

/** The feet and the tops of the two rails, leaning to the right. */
const [LEFT, RIGHT]: [[XY, XY], [XY, XY]] = [[[0.13, 0.03], [0.49, 0.97]], [[0.51, 0.03], [0.79, 0.97]]];
const on = ([foot, top]: [XY, XY], share: number): XY => [foot[0] + (top[0] - foot[0]) * share, foot[1] + (top[1] - foot[1]) * share];
const rungs = [0.12, 0.27, 0.42, 0.57, 0.72, 0.87].map((share, i): Piece => ({
  line: [on(LEFT, share), on(RIGHT, share)],
  width: 0.035,
  part: `rung${i + 1}`,
}));

export const ladder: Shape = {
  id: 'ladder',
  label: 'Ladder',
  family: 'tools',
  keywords: ['ladder', 'ladders', 'stepladder', 'step ladder', 'clean the gutters', 'gutters'],
  weak: ['climb', 'roof'],
  outline: [{ line: LEFT, width: 0.05 }, { line: RIGHT, width: 0.05 }, ...rungs],
  // One rung after another, from the foot up.
  motion: { kind: 'signal', parts: rungs.map(({ part }) => part!), seconds: 3, low: 0.35 },
};
