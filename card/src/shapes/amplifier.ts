import { disc, rounded } from './draw';
import type { Piece, Shape } from './shape';

const [X, Y] = [0.5, 0.36];

export const amplifier: Shape = {
  id: 'amplifier',
  label: 'Amplifier',
  family: 'media',
  keywords: ['amplifier', 'amplifiers', 'guitar amp', 'guitar amps', 'bass amp', 'electric guitar', 'electric guitars', 'rock band', 'heavy metal'],
  except: ['wifi amplifier', 'signal amplifier'],
  outline: [
    { line: rounded(0.05, 0.08, 0.95, 0.84, 0.05), width: 0.045, weight: 1.2 },
    // The handle and the feet.
    { line: [[0.34, 0.85], [0.37, 0.94], [0.63, 0.94], [0.66, 0.85]], width: 0.042 },
    { line: [[0.14, 0.04], [0.24, 0.04]], width: 0.045 },
    { line: [[0.76, 0.04], [0.86, 0.04]], width: 0.045 },
    // The panel of knobs, and the light at its end.
    { line: [[0.06, 0.66], [0.94, 0.66]], width: 0.034 },
    ...[0.17, 0.32, 0.47, 0.62].flatMap((x): Piece[] => [
      { arc: [x, 0.745, 0.042, 0, 360], width: 0.026 },
      { line: [[x, 0.745], [x + 0.02, 0.775]], width: 0.022 },
    ]),
    { fill: disc(0.83, 0.745, 0.032), weight: 1.4, part: 'light' },
    // The speaker behind the grille.
    { arc: [X, Y, 0.215, 0, 360], width: 0.034 },
    { arc: [X, Y, 0.13, 0, 360], width: 0.028, part: 'cone' },
    { fill: disc(X, Y, 0.045), weight: 1.4, part: 'cone' },
    // The cloth in the corners.
    ...[0.15, 0.22].flatMap((x): Piece[] => [
      { line: [[x, 0.16], [x, 0.58]], width: 0.018 },
      { line: [[1 - x, 0.16], [1 - x, 0.58]], width: 0.018 },
    ]),
  ],
  motion: { kind: 'pulse', part: 'cone', centre: [X, Y], seconds: 0.9, amount: 0.14 },
};
