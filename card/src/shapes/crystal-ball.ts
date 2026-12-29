import { around } from './draw';
import type { Piece, Shape } from './shape';

/** A glint with four points. */
const glint = (x: number, y: number, size: number, part: string): Piece => ({
  fill: Array.from({ length: 8 }, (_, i) => around([x, y], i % 2 ? size * 0.3 : size, 90 + i * 45)),
  weight: 2,
  part,
});

export const crystalBall: Shape = {
  id: 'crystal-ball',
  label: 'Crystal ball',
  family: 'good news',
  keywords: ['crystal ball', 'crystal balls', 'psychic', 'psychics', 'clairvoyant', 'tell your fortune', 'see the future', 'predict the future', 'prophecy'],
  outline: [
    { arc: [0.5, 0.6, 0.36, 0, 360], width: 0.048 },
    { arc: [0.5, 0.6, 0.28, 115, 165], width: 0.03 },
    // Mist, curling.
    { line: [[0.24, 0.46], [0.34, 0.41], [0.45, 0.45], [0.55, 0.52], [0.66, 0.5], [0.69, 0.42], [0.62, 0.36], [0.55, 0.4]], width: 0.028, part: 'mist' },
    glint(0.56, 0.72, 0.12, 'glint1'),
    glint(0.38, 0.6, 0.075, 'glint2'),
    glint(0.71, 0.62, 0.06, 'glint2'),
    // The stand.
    { line: [[0.23, 0.31], [0.2, 0.22], [0.29, 0.15], [0.2, 0.05], [0.8, 0.05], [0.71, 0.15], [0.8, 0.22], [0.77, 0.31]], width: 0.044 },
    { line: [[0.29, 0.15], [0.71, 0.15]], width: 0.03 },
  ],
  motion: [
    { kind: 'signal', parts: ['glint1', 'mist', 'glint2'], seconds: 2.4, low: 0.25 },
    { kind: 'bob', part: 'mist', seconds: 3, x: 0.02 },
  ],
};
