import { disc } from './draw';
import type { Piece, Shape } from './shape';

export const smartSpeaker: Shape = {
  id: 'smart-speaker',
  label: 'Smart speaker',
  family: 'media',
  keywords: ['smart speaker', 'smart speakers', 'voice assistant', 'voice assistants', 'voice command', 'voice commands', 'wake word'],
  outline: [
    // The can, seen from a little above.
    { arc: [0.5, 0.78, 0.25, 0, 360], ry: 0.11, width: 0.04 },
    { line: [[0.25, 0.78], [0.25, 0.18]], width: 0.045 },
    { line: [[0.75, 0.78], [0.75, 0.18]], width: 0.045 },
    { arc: [0.5, 0.18, 0.25, 180, 360], ry: 0.11, width: 0.045 },
    // The ring of light on top.
    { arc: [0.5, 0.78, 0.15, 0, 360], ry: 0.055, width: 0.03, weight: 1.8, part: 'ring' },
    ...[0.52, 0.38, 0.24].flatMap((y) =>
      [0.36, 0.5, 0.64].map((x): Piece => ({ fill: disc(x, y - (x === 0.5 ? 0.02 : 0), 0.022), weight: 1.6 })),
    ),
    // What it says, to each side.
    { arc: [0.5, 0.46, 0.36, -24, 24], width: 0.032, part: 'near' },
    { arc: [0.5, 0.46, 0.36, 156, 204], width: 0.032, part: 'near' },
    { arc: [0.5, 0.46, 0.47, -28, 28], width: 0.032, part: 'far' },
    { arc: [0.5, 0.46, 0.47, 152, 208], width: 0.032, part: 'far' },
  ],
  motion: { kind: 'signal', parts: ['ring', 'near', 'far'], seconds: 2.4, low: 0.2 },
};
