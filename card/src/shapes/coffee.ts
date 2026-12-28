import type { Act } from './marks';
import type { Piece, Shape, XY } from './shape';

const LOOP = 4.9;
/** Three wisps that curl up from the cup, one after another. */
const WISPS = [0.33, 0.47, 0.61].map((x, i) => {
  const line = Array.from({ length: 25 }, (_, k): XY => [x + 0.032 * Math.sin((k / 24) * Math.PI * 2.4 + i), 0.64 + (k / 24) * 0.3]);
  const from = i * 1.05;
  const act: Act = {
    y: [[from, 0], [from + 2.2, 0.05], [LOOP, 0]],
    high: [[from, 0.12], [from + 1.4, 1], [from + 2.2, 1.05], [LOOP, 0.12]],
    glow: [[from, 0.15], [from + 0.7, 0.95], [from + 1.5, 0.8], [from + 2.2, 0.15]],
    pivot: [x, 0.62],
  };
  return { part: `wisp${i + 1}`, line, act };
});

export const coffee: Shape = {
  id: 'coffee',
  label: 'Coffee',
  family: 'home',
  // "Morning" and "early" by themselves are the sunrise's.
  keywords: ['coffee', 'good morning', 'wake up'],
  outline: [
    // The cup, with its rim seen a little from above, then the handle and the saucer.
    { arc: [0.47, 0.56, 0.29, 0, 360], ry: 0.045, width: 0.025 },
    { line: [[0.18, 0.56], [0.2, 0.36], [0.27, 0.22], [0.36, 0.16], [0.58, 0.16], [0.67, 0.22], [0.74, 0.36], [0.76, 0.56]], width: 0.035 },
    { arc: [0.76, 0.41, 0.11, 100, -112], width: 0.03 },
    { arc: [0.47, 0.13, 0.44, 0, 360], ry: 0.065, width: 0.025 },
    ...WISPS.map(({ line, part }): Piece => ({ line, width: 0.022, weight: 1.3, part })),
  ],
  motion: { kind: 'acts', seconds: LOOP, acts: Object.fromEntries(WISPS.map(({ part, act }) => [part, act])) },
  scene: { seconds: 4 },
};
