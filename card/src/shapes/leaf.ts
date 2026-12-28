import type { Piece, Shape, XY } from './shape';

const [BASE, TIP]: [XY, XY] = [[0.2, 0.2], [0.95, 0.95]];
/** The point `t` of the way up the midrib, and `off` to its left. */
const at = (t: number, off: number): XY => [
  BASE[0] + (TIP[0] - BASE[0]) * t - off * Math.SQRT1_2,
  BASE[1] + (TIP[1] - BASE[1]) * t + off * Math.SQRT1_2,
];
/** How wide the blade is there. */
const half = (t: number) => 0.31 * Math.sin(Math.PI * t ** 0.75);
const edge = (side: number): Piece => ({
  line: Array.from({ length: 21 }, (_, i) => at(i / 20, side * half(i / 20))),
  width: 0.045,
});
const veins = [0.2, 0.4, 0.6].flatMap((t) =>
  [1, -1].map((side): Piece => ({ line: [at(t, 0), at(t + 0.14, side * half(t + 0.14) * 0.72)], width: 0.024 })),
);

export const leaf: Shape = {
  id: 'leaf',
  label: 'Leaf',
  family: 'home',
  keywords: ['leaf', 'leaves are', 'fallen leaves', 'rake the leaves', 'autumn', 'eco mode', 'foliage'],
  except: ['leaf through', 'new leaf'],
  outline: [
    edge(1),
    edge(-1),
    { line: [[0.05, 0.05], at(0.86, 0)], width: 0.034 },
    ...veins,
  ],
  motion: [
    { kind: 'rock', seconds: 3.4, degrees: 10 },
    { kind: 'bob', seconds: 5, x: 0.03 },
  ],
};
