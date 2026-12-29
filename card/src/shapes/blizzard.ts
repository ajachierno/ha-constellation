import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const flake = (centre: XY, radius: number): Piece[] =>
  [90, 150, 210].map((turn) => ({
    line: [around(centre, radius, turn), around(centre, radius, turn + 180)],
    width: 0.03,
    part: 'flakes',
  }));
const streak = (y: number, from: number, to: number): Piece => ({ line: [[from, y], [to, y]], width: 0.034, part: 'wind' });

/** Snow driven sideways by the wind. */
export const blizzard: Shape = {
  id: 'blizzard',
  label: 'Blizzard',
  family: 'weather',
  keywords: ['blizzard', 'blizzards', 'snowstorm', 'snowstorms', 'snow storm', 'whiteout', 'heavy snow', 'blowing snow', 'winter storm'],
  except: ['blizzard entertainment', 'activision blizzard', 'dairy queen blizzard', 'oreo blizzard'],
  outline: [
    ...flake([0.6, 0.82], 0.14),
    ...flake([0.27, 0.52], 0.13),
    ...flake([0.77, 0.32], 0.14),
    ...flake([0.3, 0.14], 0.11),
    streak(0.88, 0.1, 0.4),
    streak(0.76, 0.03, 0.4),
    // A gust that curls up at its end.
    streak(0.52, 0.47, 0.86),
    { arc: [0.86, 0.61, 0.09, -90, 140], width: 0.034, part: 'wind' },
    streak(0.36, 0.3, 0.56),
    streak(0.26, 0.45, 0.56),
    streak(0.09, 0.48, 0.92),
  ],
  motion: [
    { kind: 'bob', part: 'flakes', seconds: 2.4, x: 0.03 },
    { kind: 'bob', part: 'wind', seconds: 2.4, x: -0.03 },
  ],
};
