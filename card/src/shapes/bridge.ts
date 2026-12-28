import { mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const [DECK, TOP, DIP] = [0.36, 0.86, 0.46];
const TOWER = 0.26;
/** The height of the cable between the towers. */
const cable = (x: number) => DIP + (TOP - DIP) * ((x - 0.5) / (0.5 - TOWER)) ** 2;
const MAIN: XY[] = Array.from({ length: 17 }, (_, i): XY => {
  const x = TOWER + ((1 - TOWER * 2) * i) / 16;
  return [x, cable(x)];
});

export const bridge: Shape = {
  id: 'bridge',
  label: 'Bridge',
  family: 'travel',
  keywords: ['bridge', 'bridges', 'suspension bridge', 'toll'],
  except: ['zigbee bridge', 'hue bridge', 'matter bridge', 'network bridge', 'homekit bridge', 'lutron bridge', 'smart bridge', 'bridge mode', 'bridge the gap', 'death toll'],
  outline: [
    { line: [[0.02, DECK], [0.98, DECK]], width: 0.05, weight: 1.2 },
    ...mirrored([[TOWER, 0.14], [TOWER, 0.9]], { width: 0.055, weight: 1.3 }),
    { line: MAIN, width: 0.03 },
    ...mirrored([[TOWER, TOP], [0.16, 0.6], [0.02, 0.42]], { width: 0.03 }),
    ...[0.34, 0.42, 0.5, 0.58, 0.66].map((x): Piece => ({ line: [[x, DECK], [x, cable(x)]], width: 0.018 })),
    ...mirrored([[0.16, DECK], [0.16, 0.6]], { width: 0.018 }),
    { line: Array.from({ length: 33 }, (_, i): XY => [0.04 + (0.92 * i) / 32, 0.1 + 0.02 * Math.sin(i * 0.8)]), width: 0.026, part: 'water' },
  ],
  motion: [
    { kind: 'bob', seconds: 3.4, x: 0.03, part: 'water' },
    { kind: 'sway', seconds: 7, degrees: 22 },
  ],
};
