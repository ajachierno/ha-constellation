import { around, disc } from './draw';
import type { Act } from './marks';
import type { Piece, Shape, XY } from './shape';

const LOOP = 5.6;
/** How small a burst is while it climbs. */
const SHUT = 0.05;

/** Three of them, each with its place, its size and when it sets off. */
const BURSTS = ([[[0.33, 0.65], 0.32, 0], [[0.7, 0.74], 0.25, 1.1], [[0.56, 0.36], 0.3, 2.2]] as const).map(
  ([centre, radius, from], i) => {
    const part = `burst${i + 1}`;
    const spokes = Array.from({ length: 12 }, (_, k): Piece[] => {
      const angle = k * 30 + i * 11;
      const reach = k % 2 ? radius * 0.78 : radius;
      return [
        { line: [around(centre, radius * 0.22, angle), around(centre, reach * 0.8, angle)], width: 0.012, part },
        { fill: disc(...(around(centre, reach, angle) as [number, number]), 0.016), weight: 7, part },
      ];
    }).flat();
    const low = -(centre[1] - 0.03) * 0.8;
    const act: Act = {
      // Up as one bright point, open, then down as it goes out. It goes back unseen.
      y: [[from, low], [from + 0.55, 0], [from + 1.5, -0.01], [from + 2.8, -0.12], [LOOP, low]],
      wide: [[from + 0.45, SHUT], [from + 1.15, 1], [from + 2.8, 1.12], [LOOP, SHUT]],
      high: [[from + 0.45, SHUT], [from + 1.15, 1], [from + 2.8, 1.05], [LOOP, SHUT]],
      glow: [[from, 0], [from + 0.3, 0.8], [from + 0.8, 1], [from + 1.7, 0.9], [from + 2.8, 0]],
      pivot: centre as XY,
    };
    return { part, spokes, act };
  },
);

export const fireworks: Shape = {
  id: 'fireworks',
  label: 'Fireworks',
  family: 'good news',
  keywords: ['congratulations', 'congrats', 'well done', 'nailed it', 'great news', 'celebrate'],
  weak: ['awesome', 'amazing'],
  outline: BURSTS.flatMap(({ spokes }) => spokes),
  motion: { kind: 'acts', seconds: LOOP, acts: Object.fromEntries(BURSTS.map(({ part, act }) => [part, act])) },
  scene: { seconds: 4.6 },
};
