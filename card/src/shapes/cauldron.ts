import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

const bubbles = ([[0.36, 0.76, 0.05], [0.53, 0.85, 0.07], [0.68, 0.75, 0.04]] as const).map(
  ([x, y, r], i): Piece => ({ arc: [x, y, r, 0, 360], width: 0.026, weight: 1.2, part: `bubble${i + 1}` }),
);

export const cauldron: Shape = {
  id: 'cauldron',
  label: 'Cauldron',
  family: 'home',
  keywords: ['cauldron', 'cauldrons', "witch's brew", "witches' brew"],
  outline: [
    { arc: [0.5, 0.62, 0.32, 0, 360], ry: 0.07, width: 0.04 },
    // The round belly.
    { line: [[0.18, 0.62], [0.2, 0.55], [0.14, 0.48]], width: 0.042 },
    { line: [[0.82, 0.62], [0.8, 0.55], [0.86, 0.48]], width: 0.042 },
    { arc: [0.5, 0.4, 0.37, 168, 372], ry: 0.31, width: 0.047 },
    // A ring to carry it by on each side, and the feet.
    ...mirrored([[0.14, 0.48], [0.05, 0.47], [0.03, 0.38], [0.07, 0.31], [0.14, 0.33]], { width: 0.032 }),
    ...mirrored([[0.27, 0.16], [0.22, 0.03]], { width: 0.05 }),
    ...bubbles,
  ],
  motion: { kind: 'signal', parts: ['bubble1', 'bubble2', 'bubble3'], seconds: 2.4, low: 0.15 },
};
