import { around, disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const hub: XY = [0.24, 0.7];

/** The fat skirt it floats on, and the great fan at its tail. */
export const hovercraft: Shape = {
  id: 'hovercraft',
  label: 'Hovercraft',
  family: 'travel',
  keywords: ['hovercraft', 'hovercrafts', 'hover craft', 'air cushion', 'air cushion vehicle', 'airboat', 'airboats', 'amphibious vehicle'],
  outline: [
    // The skirt, in bulges.
    { line: [[0.08, 0.37], [0.02, 0.3], [0.02, 0.2], [0.09, 0.14]], width: 0.042 },
    ...Array.from({ length: 6 }, (_, i): Piece => ({ arc: [0.16 + i * 0.136, 0.15, 0.068, 180, 360], ry: 0.05, width: 0.034 })),
    ...Array.from({ length: 5 }, (_, i): Piece => ({ line: [[0.228 + i * 0.136, 0.15], [0.228 + i * 0.136, 0.3]], width: 0.018 })),
    { line: [[0.91, 0.14], [0.98, 0.2], [0.98, 0.3], [0.92, 0.37]], width: 0.042 },
    { line: [[0.06, 0.37], [0.94, 0.37]], width: 0.05 },
    { line: [[0.5, 0.37], [0.5, 0.68], [0.74, 0.68], [0.87, 0.5], [0.9, 0.37]], width: 0.04 },
    { line: [[0.71, 0.48], [0.71, 0.61], [0.77, 0.58], [0.82, 0.48], [0.71, 0.48]], width: 0.022 },
    { line: [[0.56, 0.48], [0.56, 0.61], [0.65, 0.61], [0.65, 0.48], [0.56, 0.48]], width: 0.022 },
    { arc: [...hub, 0.22, 0, 360], width: 0.042 },
    { line: [[0.15, 0.48], [0.13, 0.37]], width: 0.034 },
    { line: [[0.33, 0.48], [0.35, 0.37]], width: 0.034 },
    ...[90, 210, 330].map((turn): Piece => ({ line: [hub, around(hub, 0.12, turn - 14), around(hub, 0.17, turn), around(hub, 0.12, turn + 14), hub], width: 0.022, part: 'blades' })),
    { fill: disc(...hub, 0.03), weight: 1.6 },
  ],
  motion: [
    { kind: 'hands', pivot: hub, turns: { blades: 1.4 } },
    { kind: 'bob', seconds: 2.4, y: 0.02 },
  ],
};
