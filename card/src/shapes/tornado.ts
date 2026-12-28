import type { Piece, Shape } from './shape';

/** The turns of the funnel from the top down: middle, height and half width. */
const turns = ([[0.5, 0.88, 0.44], [0.53, 0.72, 0.34], [0.55, 0.57, 0.25], [0.52, 0.43, 0.175], [0.47, 0.3, 0.115], [0.44, 0.18, 0.07]] as const).map(
  ([x, y, half], i): Piece => ({
    // Only the top one is seen all the way round.
    arc: [x, y, half, i ? 180 : 0, 360],
    ry: half * 0.22,
    width: 0.045 - i * 0.003,
    part: i % 2 ? 'odd' : 'even',
  }),
);

export const tornado: Shape = {
  id: 'tornado',
  label: 'Tornado',
  family: 'weather',
  keywords: ['tornado', 'tornadoes', 'tornado warning', 'tornado watch', 'twister', 'funnel cloud', 'whirlwind'],
  outline: [
    ...turns,
    { line: [[0.44, 0.15], [0.42, 0.05]], width: 0.035, part: 'even' },
    // What it throws up.
    { line: [[0.24, 0.05], [0.33, 0.1]], width: 0.028 },
    { line: [[0.62, 0.05], [0.53, 0.1]], width: 0.028 },
  ],
  motion: [
    { kind: 'bob', part: 'odd', seconds: 1.5, x: 0.035 },
    { kind: 'bob', part: 'even', seconds: 1.5, x: -0.035 },
  ],
};
