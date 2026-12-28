import { disc, mirrored, rounded } from './draw';
import type { Piece, Shape } from './shape';

const leds = [0.24, 0.38, 0.52].map((x, i): Piece => ({ fill: disc(x, 0.22, 0.032), weight: 2, part: `led${i + 1}` }));

export const router: Shape = {
  id: 'router',
  label: 'Router',
  family: 'tools',
  keywords: ['routers', 'modem', 'access point', 'access points', 'mesh router'],
  outline: [
    { line: rounded(0.06, 0.08, 0.94, 0.36, 0.07), width: 0.045 },
    ...mirrored([[0.2, 0.36], [0.13, 0.88]], { width: 0.05 }),
    ...leds,
    { line: [[0.68, 0.22], [0.82, 0.22]], width: 0.03 },
    { fill: disc(0.5, 0.5, 0.035), weight: 1.6, part: 'dot' },
    { arc: [0.5, 0.5, 0.16, 42, 138], width: 0.04, part: 'arc1' },
    { arc: [0.5, 0.5, 0.3, 42, 138], width: 0.04, part: 'arc2' },
  ],
  motion: { kind: 'signal', parts: ['led1', 'led2', 'led3', 'dot', 'arc1', 'arc2'], seconds: 3, low: 0.25 },
};
