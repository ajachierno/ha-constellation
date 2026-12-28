import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The hole, which everything hangs from, and the angle that the tag hangs at. */
const HOLE: XY = [0.36, 0.7];
const TILT = 24;
/** A point of the tag, from how far it is down from the hole and to the right, before it was tilted. */
function at(right: number, down: number): XY {
  const [x, y] = around([0, 0], 1, TILT);
  return [HOLE[0] + right * x + down * y, HOLE[1] + right * y - down * x];
}
const bend = (points: readonly (readonly [number, number])[], width: number, weight = 1): Piece => ({
  line: points.map(([right, down]) => at(right, down)),
  width,
  weight,
  part: 'tag',
});
/** Half of the S, about its own centre. */
const bow = (down: number, from: number, to: number): [number, number][] =>
  Array.from({ length: 13 }, (_, i) => {
    const [x, y] = around([0, 0], 1, from + ((to - from) * i) / 12);
    return [x * 0.095, down - y * 0.08];
  });

export const priceTag: Shape = {
  id: 'price-tag',
  label: 'Price tag',
  family: 'money',
  keywords: ['price drop', 'discount', 'on sale', 'black friday', 'cyber monday'],
  weak: ['price', 'prices', 'sale'],
  outline: [
    bend([[-0.1, -0.12], [0.1, -0.12], [0.24, 0.04], [0.24, 0.6], [-0.24, 0.6], [-0.24, 0.04], [-0.1, -0.12]], 0.045),
    { arc: [...HOLE, 0.045, 0, 360], width: 0.025, weight: 1.3, part: 'tag' },
    // The currency mark.
    bend([...bow(0.26, 25, 270), ...bow(0.42, 90, -155)], 0.045, 1.7),
    bend([[0, 0.13], [0, 0.55]], 0.028, 1.2),
    // The loop of string, from the hole up over a nail that is not there.
    { line: [HOLE, [0.4, 0.86], [0.5, 0.95], [0.6, 0.96], [0.64, 0.89], [0.58, 0.8], HOLE], width: 0.018, weight: 1.2, part: 'tag' },
  ],
  motion: {
    kind: 'acts',
    seconds: 3.6,
    acts: { tag: { turn: [[0, 0], [0.9, 11], [2.7, -11], [3.6, 0]], pivot: HOLE } },
  },
};
