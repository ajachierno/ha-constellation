import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

/** One unit of the rack, from the bottom up. */
const units = [0.06, 0.37, 0.68].flatMap((bottom, i): Piece[] => [
  { line: rounded(0.08, bottom, 0.92, bottom + 0.26, 0.05), width: 0.04 },
  { fill: disc(0.21, bottom + 0.13, 0.035), weight: 2, part: `led${i + 1}` },
  { fill: disc(0.33, bottom + 0.13, 0.035), weight: 2, part: `led${i + 1}` },
  { line: [[0.56, bottom + 0.09], [0.8, bottom + 0.09]], width: 0.022 },
  { line: [[0.56, bottom + 0.17], [0.8, bottom + 0.17]], width: 0.022 },
]);

export const server: Shape = {
  id: 'server',
  label: 'Server',
  family: 'data',
  keywords: ['servers', 'home server', 'media server', 'plex', 'plex server', 'server rack', 'data center', 'nas'],
  outline: units,
  motion: { kind: 'signal', parts: ['led3', 'led2', 'led1'], seconds: 2.2, low: 0.2 },
};
