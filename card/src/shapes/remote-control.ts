import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

export const remoteControl: Shape = {
  id: 'remote-control',
  label: 'Remote control',
  family: 'media',
  keywords: ['remote control', 'remote controls', 'tv remote', 'the remote', 'remotes', 'universal remote'],
  weak: ['remote'],
  except: ['remote work', 'remote access'],
  outline: [
    { line: rounded(0.29, 0.02, 0.71, 0.8, 0.09), width: 0.045 },
    { fill: disc(0.5, 0.72, 0.035), weight: 1.4 },
    // The ring of arrows.
    { arc: [0.5, 0.55, 0.115, 0, 360], width: 0.034 },
    { fill: disc(0.5, 0.55, 0.035) },
    ...[0.34, 0.23, 0.12].flatMap((y): Piece[] => [0.4, 0.5, 0.6].map((x) => ({ fill: disc(x, y, 0.027), weight: 1.4 }))),
    { arc: [0.5, 0.74, 0.15, 48, 132], width: 0.034, part: 'arc1' },
    { arc: [0.5, 0.74, 0.235, 48, 132], width: 0.034, part: 'arc2' },
  ],
  motion: { kind: 'signal', parts: ['arc1', 'arc2'], seconds: 1.8, low: 0.12 },
};
