import { disc } from './draw';
import type { Piece, Shape } from './shape';

export const shed: Shape = {
  id: 'shed',
  label: 'Shed',
  family: 'home',
  keywords: ['shed', 'sheds', 'tool shed', 'garden shed', 'the shed'],
  except: ['shed light', 'shed some light', 'sheds light', 'shed a tear'],
  outline: [
    // A roof that slopes one way.
    { line: [[0.03, 0.64], [0.97, 0.86], [0.97, 0.94], [0.03, 0.72], [0.03, 0.64]], width: 0.038 },
    { line: [[0.12, 0.66], [0.12, 0.06], [0.88, 0.06], [0.88, 0.84]], width: 0.045 },
    // The door, braced.
    { line: [[0.46, 0.06], [0.46, 0.6], [0.78, 0.6], [0.78, 0.06]], width: 0.035 },
    { line: [[0.46, 0.48], [0.78, 0.48]], width: 0.026 },
    { line: [[0.46, 0.18], [0.78, 0.18]], width: 0.026 },
    { line: [[0.46, 0.18], [0.78, 0.48]], width: 0.026 },
    { fill: disc(0.72, 0.33, 0.022) },
    // The window.
    { line: [[0.19, 0.36], [0.19, 0.55], [0.38, 0.55], [0.38, 0.36], [0.19, 0.36]], width: 0.03 },
    { line: [[0.285, 0.36], [0.285, 0.55]], width: 0.02 },
    // Boards.
    ...[0.16, 0.26].map((y): Piece => ({ line: [[0.12, y], [0.46, y]], width: 0.018 })),
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 34 },
  depth: 0.14,
};
