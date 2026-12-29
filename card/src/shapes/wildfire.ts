import type { Piece, Shape, XY } from './shape';

/** Half a pine tree from the top down, as steps out from the trunk and down from the tip. */
const SIDE: readonly XY[] = [[0, 0], [0.11, 0.2], [0.06, 0.2], [0.16, 0.4], [0.09, 0.4], [0.2, 0.62]];
const tree = (x: number, top: number): Piece => ({
  line: [...SIDE.map(([out, down]): XY => [x - out, top - down]).reverse(), ...SIDE.slice(1).map(([out, down]): XY => [x + out, top - down])],
  width: 0.036,
});

/** A flame with its foot at `y`, in steps of its width and height. */
const TONGUE: readonly XY[] = [[0, 0], [-0.36, 0.06], [-0.5, 0.28], [-0.38, 0.52], [-0.22, 0.4], [-0.12, 0.72], [0.08, 1], [0.12, 0.7], [0.28, 0.5], [0.34, 0.62], [0.5, 0.3], [0.36, 0.06], [0, 0]];
const flame = (x: number, y: number, wide: number, high: number, part: string): Piece[] => {
  const line = TONGUE.map(([across, up]): XY => [x + across * wide, y + up * high]);
  return [{ line, width: 0.034, weight: 1.2, part }, { fill: line, weight: 0.25, part }];
};

/** Pine trees with flames at their feet. */
export const wildfire: Shape = {
  id: 'wildfire',
  label: 'Wildfire',
  family: 'warning',
  keywords: ['wildfires', 'wildfire', 'forest fire', 'forest fires', 'brush fire', 'brush fires', 'wildfire smoke', 'wildfire warning', 'red flag warning', 'burn ban', 'fire danger', 'fire season', 'acres burned', 'evacuation order', 'evacuation orders'],
  outline: [
    tree(0.25, 0.97),
    tree(0.75, 0.97),
    ...flame(0.5, 0.04, 0.32, 0.56, 'flame1'),
    ...flame(0.18, 0.04, 0.28, 0.3, 'flame2'),
    ...flame(0.82, 0.04, 0.28, 0.3, 'flame3'),
  ],
  motion: [
    { kind: 'pulse', part: 'flame1', centre: [0.5, 0.04], seconds: 1.1, amount: 0.09 },
    { kind: 'pulse', part: 'flame2', centre: [0.18, 0.04], seconds: 0.9, amount: 0.1 },
    { kind: 'pulse', part: 'flame3', centre: [0.82, 0.04], seconds: 1.3, amount: 0.1 },
  ],
};
