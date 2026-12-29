import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const rings = Array.from({ length: 7 }, (_, i): Piece => ({ arc: [0.2, 0.86 - i * 0.12, 0.085, 0, 300], ry: 0.034, width: 0.026 }));

/** A spiral notebook, closed at the left by its wire. */
export const notebook: Shape = {
  id: 'notebook',
  label: 'Notebook',
  family: 'home',
  keywords: ['notebook', 'notebooks', 'spiral notebook', 'notepad', 'journal', 'journaling', 'diary', 'bullet journal'],
  except: ['wall street journal', 'medical journal', 'scientific journal'],
  outline: [
    { line: rounded(0.2, 0.04, 0.9, 0.96, 0.05), width: 0.045, weight: 1.2 },
    ...rings,
    { line: [[0.4, 0.06], [0.4, 0.94]], width: 0.018 },
    ...[0.78, 0.65, 0.52, 0.39, 0.26].map((y, i): Piece => ({ line: [[0.47, y], [i === 4 ? 0.66 : 0.81, y]], width: 0.026 })),
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 24 },
};
