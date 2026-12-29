import { disc, mirrored } from './draw';
import type { Piece, Shape } from './shape';

const straw = [-0.05, 0, 0.05];

export const scarecrow: Shape = {
  id: 'scarecrow',
  label: 'Scarecrow',
  family: 'home',
  keywords: ['scarecrow', 'scarecrows', 'cornfield', 'cornfields', 'corn maze', 'keep the birds away', 'scare the birds away'],
  outline: [
    // A battered hat.
    { line: [[0.28, 0.8], [0.72, 0.8]], width: 0.05 },
    { line: [[0.38, 0.8], [0.43, 0.97], [0.55, 0.93], [0.62, 0.8]], width: 0.04 },
    // The sack head with button eyes and a stitched mouth.
    { arc: [0.5, 0.69, 0.13, 125, 415], width: 0.04 },
    { fill: disc(0.45, 0.71, 0.02) },
    { fill: disc(0.55, 0.71, 0.02) },
    { arc: [0.5, 0.67, 0.06, 200, 340], width: 0.022 },
    // The coat on its cross.
    { line: [[0.43, 0.56], [0.12, 0.54], [0.12, 0.4], [0.36, 0.41], [0.31, 0.17], [0.69, 0.17], [0.64, 0.41], [0.88, 0.4], [0.88, 0.54], [0.57, 0.56]], width: 0.042 },
    { line: [[0.35, 0.33], [0.65, 0.33]], width: 0.032 },
    { fill: disc(0.5, 0.47, 0.018) },
    { fill: disc(0.5, 0.39, 0.018) },
    // Straw at the cuffs and hem, and the pole.
    ...straw.flatMap((y): Piece[] => mirrored([[0.1, 0.47 + y * 0.6], [0.02, 0.47 + y * 1.7]], { width: 0.022 })),
    ...straw.flatMap((x): Piece[] => mirrored([[0.39 + x, 0.15], [0.385 + x * 1.3, 0.08]], { width: 0.022 })),
    { line: [[0.5, 0.16], [0.5, 0.02]], width: 0.05 },
  ],
  motion: { kind: 'rock', seconds: 4, degrees: 6 },
};
