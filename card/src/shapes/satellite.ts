import type { Piece, Shape, XY } from './shape';

/** Drawn upright about the middle, then tipped so the dish looks down to the left. */
const TIP = -45;
const tipped = ([x, y]: XY): XY => {
  const a = (TIP * Math.PI) / 180;
  return [0.52 + x * Math.cos(a) - y * Math.sin(a), 0.52 + x * Math.sin(a) + y * Math.cos(a)];
};
const line = (points: readonly XY[], width: number): Piece => ({ line: points.map(tipped), width });
const arc = (y: number, radius: number, from: number, to: number, width: number, part?: string): Piece => {
  const [cx, cy] = tipped([0, y]);
  return { arc: [cx, cy, radius, from + TIP, to + TIP], width, ...(part ? { part } : {}) };
};
const panel = (side: number): Piece[] => [
  line([[0.2, -0.11], [0.2, 0.11], [0.54, 0.11], [0.54, -0.11], [0.2, -0.11]].map(([x, y]): XY => [x! * side, y!]), 0.034),
  line([[0.313 * side, -0.11], [0.313 * side, 0.11]], 0.02),
  line([[0.427 * side, -0.11], [0.427 * side, 0.11]], 0.02),
  line([[0.2 * side, 0], [0.54 * side, 0]], 0.02),
  line([[0.1 * side, 0], [0.2 * side, 0]], 0.04),
];

export const satellite: Shape = {
  id: 'satellite',
  label: 'Satellite',
  family: 'travel',
  keywords: ['satellite', 'satellites', 'space station', 'orbit', 'orbiting'],
  except: ['voice satellite', 'voice satellites', 'assist satellite', 'assist satellites'],
  outline: [
    line([[-0.1, -0.13], [-0.1, 0.15], [0.1, 0.15], [0.1, -0.13], [-0.1, -0.13]], 0.04),
    ...panel(1),
    ...panel(-1),
    arc(-0.28, 0.13, 0, 180, 0.036),
    line([[-0.13, -0.28], [0.13, -0.28]], 0.026),
    arc(-0.28, 0.12, 235, 305, 0.032, 'beam1'),
    arc(-0.28, 0.2, 235, 305, 0.032, 'beam2'),
    arc(-0.28, 0.28, 235, 305, 0.032, 'beam3'),
 ],
  motion: [
    { kind: 'signal', parts: ['beam1', 'beam2', 'beam3'], seconds: 2.2, low: 0.12 },
    { kind: 'bob', seconds: 5, x: 0.02, y: 0.02 },
 ],
};
