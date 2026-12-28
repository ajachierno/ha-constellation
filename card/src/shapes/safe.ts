import { around, disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const DIAL: XY = [0.47, 0.54];

export const safe: Shape = {
  id: 'safe',
  label: 'Safe',
  family: 'money',
  keywords: ['the safe', 'gun safe', 'wall safe', 'safe is locked', 'safe is open', 'vault', 'strongbox', 'valuables'],
  except: ['the safe side', 'the safe choice', 'the safe bet', 'the safest'],
  outline: [
    { line: rounded(0.04, 0.12, 0.96, 0.96, 0.06), width: 0.05 },
    { line: rounded(0.14, 0.22, 0.86, 0.86, 0.03), width: 0.03 },
    // The wheel.
    { arc: [...DIAL, 0.15, 0, 360], width: 0.038, part: 'wheel' },
    ...[90, 210, 330].flatMap((turn): Piece[] => [
      { line: [DIAL, around(DIAL, 0.22, turn)], width: 0.034, part: 'wheel' },
      { fill: disc(...around(DIAL, 0.225, turn), 0.03), part: 'wheel' },
    ]),
    { fill: disc(...DIAL, 0.045), part: 'wheel' },
    // Hinges and feet.
    { line: [[0.8, 0.7], [0.8, 0.78]], width: 0.045 },
    { line: [[0.8, 0.3], [0.8, 0.38]], width: 0.045 },
    { line: [[0.16, 0.12], [0.16, 0.05], [0.28, 0.05], [0.28, 0.12]], width: 0.038 },
    { line: [[0.72, 0.12], [0.72, 0.05], [0.84, 0.05], [0.84, 0.12]], width: 0.038 },
  ],
  motion: { kind: 'hands', pivot: DIAL, turns: { wheel: 5 } },
};
