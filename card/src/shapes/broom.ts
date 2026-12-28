import { disc } from './draw';
import type { Act } from './marks';
import type { Piece, Shape, XY } from './shape';

const LOOP = 4;
/** Dust on each side, thrown ahead of the broom as it comes that way. */
const DUST = [1, -1].flatMap((side) =>
  [0, 1, 2, 3, 4].map((i) => {
    const from = (side > 0 ? 0.1 : 1.9) + i * 0.06;
    const way = side * (0.32 + i * 0.02);
    const act: Act = {
      x: [[from, 0], [from + 1.1, way], [LOOP, 0]],
      y: [[from, 0], [from + 0.45, 0.1 + ((i * 2) % 5) * 0.06], [from + 1.15, 0.02], [LOOP, 0]],
      glow: [[0, 0.55], [from, 0.55], [from + 0.25, 1], [from + 1.15, 0], [LOOP - 0.5, 0], [LOOP, 0.55]],
    };
    // Those on the left are hidden until the broom has swept the right.
    if (side < 0) act.glow = [[0, 0], [1.2, 0], [from, 0.6], [from + 0.25, 1], [from + 1.15, 0]];
    return { part: `dust${side > 0 ? 'r' : 'l'}${i + 1}`, x: 0.5 + side * (0.27 + i * 0.03), y: 0.035 + (i % 2) * 0.03, act };
  }),
);

const bristles = [-2, -1, 0, 1, 2].map((i): Piece => ({ line: [[0.5 + i * 0.035, 0.32], [0.5 + i * 0.075, 0.05]], width: 0.022, part: 'broom' }));

export const broom: Shape = {
  id: 'broom',
  label: 'Broom',
  family: 'tools',
  keywords: ['cleaned up', 'cleanup', 'cleared out', 'deleted'],
  // The sky and the fog are cleared too.
  weak: ['tidy', 'removed', 'cleared'],
  except: ['cleared up'],
  outline: [
    { line: [[0.5, 0.97], [0.5, 0.42]], width: 0.045, part: 'broom' },
    { line: [[0.43, 0.42], [0.57, 0.42], [0.59, 0.33], [0.41, 0.33], [0.43, 0.42]], width: 0.03, part: 'broom' },
    { line: [[0.41, 0.32], [0.31, 0.03], [0.69, 0.03], [0.59, 0.32]] as XY[], width: 0.028, part: 'broom' },
    ...bristles,
    ...DUST.map(({ x, y, part }): Piece => ({ fill: disc(x, y, 0.027), weight: 4, part })),
  ],
  motion: {
    kind: 'acts',
    seconds: LOOP,
    acts: {
      broom: {
        turn: [[0, 0], [1, 17], [3, -17], [LOOP, 0]],
        pivot: [0.5, 0.97],
      },
      ...Object.fromEntries(DUST.map(({ part, act }) => [part, act])),
    },
  },
  scene: { seconds: 4 },
};
