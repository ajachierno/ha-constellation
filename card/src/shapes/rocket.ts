import { disc, mirrored } from './draw';
import type { Act, Marks } from './marks';
import type { Piece, Shape } from './shape';

/** When it leaves the pad, and how high it is after that. It is smaller the further it goes. */
const CLIMB: Marks = [[1.7, 0], [2.3, 0.05], [2.9, 0.24], [3.5, 0.6], [4.1, 1.02]];
const SIZE: Marks = [[2.3, 1], [4.1, 0.4]];

/** Smoke that comes up with the flame and is left behind, one puff after another. */
const PUFFS = [0, 1, 2, 3, 4, 5].map((i) => {
  const at = 2 + i * 0.28;
  const part = `puff${i + 1}`;
  const side = i % 2 ? 0.045 : -0.045;
  const rise = 0.02 + i * 0.15;
  const act: Act = {
    y: [[1.7, 0], [at, rise * 0.55], [at + 0.45, rise]],
    x: [[at, 0], [5.4, side]],
    wide: [[at, 0.6], [5.4, 1.9 - i * 0.12]],
    high: [[at, 0.6], [5.4, 1.7 - i * 0.12]],
    glow: [[1.2 + i * 0.1, 0], [at + 0.2, 0.9], [5.6, 0.55]],
    pivot: [0.5, 0.2],
  };
  return { part, act };
});

const ship = (act: Act): Act => ({ ...act, y: CLIMB, wide: SIZE, high: SIZE, pivot: [0.5, 0.6] });

export const rocket: Shape = {
  id: 'rocket',
  label: 'Rocket',
  family: 'good news',
  keywords: ['deploy', 'deployed', 'deploying', 'launch', 'launched', 'shipped it', 'went live'],
  weak: ['release', 'live'],
  outline: [
    ...mirrored([[0.5, 0.98], [0.42, 0.88], [0.385, 0.76], [0.385, 0.42], [0.42, 0.32], [0.5, 0.32]], { width: 0.03, part: 'ship' }),
    ...mirrored([[0.385, 0.54], [0.28, 0.4], [0.28, 0.28], [0.4, 0.36]], { width: 0.028, part: 'ship' }),
    { arc: [0.5, 0.7, 0.055, 0, 360], width: 0.022, weight: 1.3, part: 'ship' },
    { line: [[0.4, 0.8], [0.6, 0.8]], width: 0.015, part: 'ship' },
    { fill: [[0.44, 0.3], [0.56, 0.3], [0.54, 0.2], [0.5, 0.1], [0.46, 0.2]], weight: 2.2, part: 'flame' },
    ...PUFFS.map(({ part }): Piece => ({ fill: disc(0.5, 0.2, 0.05), weight: 2, part })),
    // The pad, with a tower at one side.
    { line: [[0.16, 0.06], [0.84, 0.06]], width: 0.035, part: 'pad' },
    { line: [[0.76, 0.08], [0.76, 0.8]], width: 0.025, weight: 0.7, part: 'pad' },
    ...[0.62, 0.42].map((y): Piece => ({ line: [[0.76, y], [0.66, y]], width: 0.018, weight: 0.8, part: 'pad' })),
  ],
  motion: {
    kind: 'acts',
    seconds: 5.6,
    once: true,
    acts: {
      ship: ship({ glow: [[3.5, 1], [4.1, 0]] }),
      // Its flame grows before anything moves, then stretches as it climbs.
      flame: {
        y: CLIMB,
        wide: [[0.5, 0.4], [1.6, 1.1], [2.3, 1.2], [4.1, 0.5]],
        high: [[0.5, 0.15], [1.5, 1], [2.4, 1.7], [4.1, 0.6]],
        glow: [[0.3, 0], [0.8, 0.8], [1.6, 1], [3.5, 1], [4.1, 0]],
        pivot: [0.5, 0.31],
      },
      ...Object.fromEntries(PUFFS.map(({ part, act }) => [part, act])),
      pad: { glow: [[2.4, 1], [3.6, 0.3]] },
    },
  },
  scene: { seconds: 5, once: true },
};
