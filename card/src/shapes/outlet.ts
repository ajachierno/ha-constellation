import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const prong = (y: number): Piece => ({ line: [[0.71, y], [0.57, y]], width: 0.035, weight: 1.4, part: 'plug' });
const plug = (line: readonly XY[], width: number): Piece => ({ line, width, part: 'plug' });

export const outlet: Shape = {
  id: 'outlet',
  label: 'Outlet',
  family: 'home',
  keywords: [
    ...['outlet', 'outlets', 'smart plug', 'smart plugs'],
    // What is said of one after a command.
    ...['plug is on', 'plug is off', 'plug is now on', 'plug is now off', 'plugs are on', 'plugs are off', 'plugs are now on', 'plugs are now off'],
  ],
  // Not "plugs" or "plugged" too: "plug it in" is said of anything.
  weak: ['plug'],
  except: ['news outlet', 'news outlets', 'media outlet', 'media outlets'],
  outline: [
    { line: rounded(0.02, 0.1, 0.5, 0.9, 0.06), width: 0.045 },
    // Two slots, and the round hole for the ground.
    { line: [[0.17, 0.5], [0.17, 0.7]], width: 0.055, weight: 1.6 },
    { line: [[0.35, 0.5], [0.35, 0.7]], width: 0.055, weight: 1.6 },
    { fill: disc(0.26, 0.33, 0.055), weight: 2 },
    // The plug on its way in, from the side, with its cord behind it.
    plug([[0.71, 0.36], [0.71, 0.64], [0.8, 0.64], [0.88, 0.55], [0.88, 0.45], [0.8, 0.36], [0.71, 0.36]], 0.04),
    prong(0.57),
    prong(0.43),
    plug([[0.88, 0.5], [0.94, 0.48], [0.97, 0.4], [0.97, 0.24], [0.94, 0.12]], 0.035),
  ],
  motion: { kind: 'acts', seconds: 3.6, acts: { plug: { x: [[0.3, 0], [1.2, -0.17], [2.5, -0.17], [3.4, 0]] } } },
};
