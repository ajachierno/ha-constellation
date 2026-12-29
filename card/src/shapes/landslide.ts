import type { Piece, Shape, XY } from './shape';

/** A place on the house: `u` along its floor, which lies on the slope, and `v` up from it. */
const on = (u: number, v: number): XY => [0.26 + 0.755 * u + 0.656 * v, 0.72 - 0.656 * u + 0.755 * v];
const rock = (x: number, y: number, size: number): Piece => ({
  line: ([[-1, -0.3], [-0.5, 0.8], [0.4, 1], [1, 0.2], [0.6, -0.8], [-0.4, -0.9], [-1, -0.3]] as const).map(([a, b]) => [x + a * size, y + b * size]),
  width: 0.032,
  part: 'rocks',
});

/** A house and rocks going down a hillside. */
export const landslide: Shape = {
  id: 'landslide',
  label: 'Landslide',
  family: 'warning',
  keywords: ['landslide', 'landslides', 'mudslide', 'mudslides', 'rockslide', 'rockslides', 'rock slide', 'falling rocks', 'debris flow'],
  except: ['landslide victory', 'landslide win', 'in a landslide', 'by a landslide'],
  outline: [
    { line: [[0.03, 0.06], [0.03, 0.84], [0.15, 0.81], [0.26, 0.72], [0.52, 0.49], [0.7, 0.27], [0.84, 0.13], [0.97, 0.06], [0.03, 0.06]], width: 0.044 },
    // The house.
    { line: [on(0.02, 0.02), on(0.02, 0.18), on(0.27, 0.18), on(0.27, 0.02)], width: 0.038, part: 'house' },
    { line: [on(-0.04, 0.17), on(0.145, 0.33), on(0.33, 0.17)], width: 0.042, part: 'house' },
    { line: [on(0.11, 0.02), on(0.11, 0.11), on(0.18, 0.11), on(0.18, 0.02)], width: 0.024, part: 'house' },
    rock(0.84, 0.56, 0.065),
    rock(0.9, 0.27, 0.06),
    rock(0.73, 0.4, 0.05),
    // Earth on the move.
    { line: [[0.12, 0.68], [0.28, 0.54]], width: 0.026 },
    { line: [[0.36, 0.47], [0.5, 0.33]], width: 0.026 },
    { line: [[0.12, 0.46], [0.25, 0.34]], width: 0.026 },
    { line: [[0.34, 0.26], [0.45, 0.16]], width: 0.026 },
  ],
  motion: [
    { kind: 'bob', part: 'house', seconds: 2.4, x: 0.02, y: -0.024 },
    { kind: 'bob', part: 'rocks', seconds: 1.8, y: 0.03 },
  ],
};
