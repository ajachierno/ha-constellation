import { around, cloudOutline } from './draw';
import type { Piece, Shape, XY } from './shape';

const drop = ([x, y]: XY, part: string): Piece => ({ line: [[x + 0.025, y + 0.07], [x - 0.025, y - 0.07]], width: 0.034, weight: 1.2, part });
const flake = (centre: XY, part: string): Piece[] =>
  [90, 150, 210].map((turn) => ({ line: [around(centre, 0.075, turn), around(centre, 0.075, turn + 180)], width: 0.024, part }));

/** Rain and snow together. */
export const sleet: Shape = {
  id: 'sleet',
  label: 'Sleet',
  family: 'weather',
  keywords: ['sleet', 'sleeting', 'sleety', 'ice pellets', 'rain and snow', 'snow and rain', 'rain mixed with snow', 'snow mixed with rain', 'wintry showers'],
  outline: [
    ...cloudOutline(0.07),
    drop([0.22, 0.34], 'fall1'),
    ...flake([0.4, 0.34], 'fall2'),
    drop([0.6, 0.34], 'fall3'),
    ...flake([0.78, 0.34], 'fall1'),
    ...flake([0.24, 0.13], 'fall3'),
    drop([0.42, 0.13], 'fall1'),
    ...flake([0.61, 0.13], 'fall2'),
    drop([0.8, 0.13], 'fall3'),
  ],
  motion: { kind: 'fall', parts: ['fall1', 'fall2', 'fall3'], seconds: 2, distance: 0.05 },
};
