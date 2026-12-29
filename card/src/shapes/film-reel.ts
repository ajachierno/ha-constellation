import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.44, 0.52];

export const filmReel: Shape = {
  id: 'film-reel',
  label: 'Film reel',
  family: 'media',
  keywords: ['film reel', 'film festival', 'cinema', 'cinemas', 'movie theater', 'movie theaters', 'in theaters', 'movie premiere', 'academy awards', 'the oscars', 'documentary', 'documentaries'],
  outline: [
    { arc: [...HUB, 0.41, 0, 360], width: 0.045 },
    ...[90, 162, 234, 306, 18].map((turn): Piece => ({ arc: [...around(HUB, 0.245, turn), 0.095, 0, 360], width: 0.032, part: 'reel' })),
    { fill: disc(...HUB, 0.045), weight: 1.8 },
    // The film running off it.
    { line: [[0.44, 0.075], [0.97, 0.075], [0.97, 0.235], [0.76, 0.235]], width: 0.034 },
    ...[0.73, 0.81, 0.89].map((x): Piece => ({ line: [[x, 0.125], [x, 0.18]], width: 0.04, weight: 1.4 })),
  ],
  motion: { kind: 'hands', pivot: HUB, turns: { reel: 6 } },
};
