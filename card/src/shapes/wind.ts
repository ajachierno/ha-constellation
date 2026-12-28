import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A gust that blows in level from the left and curls over at its end, up or down. */
function gust(left: number, y: number, right: number, radius: number, up: 1 | -1): Piece {
  const centre: XY = [right, y + radius * up];
  const curl = Array.from({ length: 27 }, (_, i) => around(centre, radius, up * (-90 + i * 10)));
  return { line: [[left, y], ...curl], width: 0.048 };
}

export const wind: Shape = {
  id: 'wind',
  label: 'Wind',
  family: 'weather',
  keywords: ['wind', 'winds', 'windy', 'breeze', 'breezy', 'gusts', 'gusty', 'wind speed'],
  weak: ['blowing'],
  except: ['wind down', 'wind up', 'winds down', 'winds up'],
  outline: [
    gust(0.1, 0.62, 0.45, 0.15, 1),
    gust(0.03, 0.47, 0.82, 0.14, 1),
    gust(0.16, 0.32, 0.6, 0.13, -1),
  ],
  motion: { kind: 'bob', seconds: 3.2, x: 0.04 },
};
