import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const SUN: XY = [0.5, 0.75];
const crack = (...line: XY[]): Piece => ({ line, width: 0.03 });

/** Cracked earth under the sun. */
export const drought: Shape = {
  id: 'drought',
  label: 'Drought',
  family: 'weather',
  keywords: ['drought', 'droughts', 'dry spell', 'water shortage', 'water shortages', 'water restrictions', 'parched'],
  except: ['title drought', 'championship drought', 'scoring drought', 'playoff drought'],
  outline: [
    { arc: [...SUN, 0.115, 0, 360], width: 0.045 },
    ...Array.from({ length: 10 }, (_, i): Piece => ({
      line: [around(SUN, 0.165, i * 36 + 18), around(SUN, 0.235, i * 36 + 18)],
      width: 0.034,
      part: 'rays',
    })),
    { line: [[0.03, 0.44], [0.97, 0.44]], width: 0.044 },
    // Two rows of cracks that meet, with gaps for plates between them.
    crack([0.22, 0.44], [0.26, 0.35], [0.19, 0.27]),
    crack([0.52, 0.44], [0.48, 0.36], [0.54, 0.28]),
    crack([0.8, 0.44], [0.77, 0.35], [0.83, 0.26]),
    crack([0.03, 0.24], [0.19, 0.27], [0.35, 0.22], [0.54, 0.28], [0.68, 0.21], [0.83, 0.26], [0.97, 0.23]),
    crack([0.35, 0.22], [0.31, 0.13], [0.36, 0.04]),
    crack([0.68, 0.21], [0.72, 0.13], [0.67, 0.04]),
    crack([0.1, 0.255], [0.13, 0.15], [0.07, 0.04]),
    crack([0.31, 0.13], [0.13, 0.15]),
    crack([0.72, 0.13], [0.9, 0.12], [0.94, 0.04]),
    crack([0.33, 0.1], [0.5, 0.14], [0.69, 0.09]),
  ],
  motion: { kind: 'pulse', part: 'rays', centre: SUN, seconds: 2.4, amount: 0.07 },
};
