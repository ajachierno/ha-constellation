import { around } from './draw';
import type { Piece, Shape } from './shape';

const star = (x: number, y: number, size: number, part: string): Piece => ({
  fill: Array.from({ length: 10 }, (_, i) => around([x, y], i % 2 ? size * 0.45 : size, 90 + i * 36)),
  weight: 1.5,
  part,
});

export const wizardHat: Shape = {
  id: 'wizard-hat',
  label: 'Wizard hat',
  family: 'good news',
  keywords: ['wizard hat', 'wizard hats', 'wizards', 'wizardry', 'sorcerer', 'sorcerers', 'sorcery', 'warlock', 'warlocks'],
  except: ['washington wizards', 'the wizards'],
  outline: [
    // The cone, bent over at the tip.
    { line: [[0.23, 0.24], [0.3, 0.45], [0.38, 0.66], [0.47, 0.84], [0.58, 0.94], [0.7, 0.93], [0.83, 0.82], [0.71, 0.83], [0.65, 0.76], [0.67, 0.6], [0.72, 0.42], [0.77, 0.24]], width: 0.046 },
    // The brim, out of sight behind the cone.
    { arc: [0.5, 0.2, 0.47, 126, 414], ry: 0.13, width: 0.046 },
    { arc: [0.5, 0.24, 0.27, 180, 360], ry: 0.06, width: 0.03 },
    star(0.41, 0.37, 0.085, 'star1'),
    star(0.6, 0.47, 0.065, 'star2'),
    star(0.49, 0.63, 0.075, 'star3'),
    star(0.17, 0.72, 0.06, 'star2'),
    star(0.87, 0.55, 0.06, 'star1'),
  ],
  motion: [
    { kind: 'signal', parts: ['star1', 'star2', 'star3'], seconds: 1.8, low: 0.25 },
    { kind: 'rock', seconds: 3.2, degrees: 7 },
  ],
};
