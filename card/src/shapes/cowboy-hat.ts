import type { Shape } from './shape';

export const cowboyHat: Shape = {
  id: 'cowboy-hat',
  label: 'Cowboy hat',
  family: 'home',
  keywords: ['cowboy hat', 'cowboy hats', 'cowboy', 'cowgirl', 'cowgirls', 'wild west', 'howdy', 'yeehaw'],
  outline: [
    // The pinched crown.
    { line: [[0.27, 0.42], [0.29, 0.6], [0.33, 0.76], [0.4, 0.83], [0.5, 0.77], [0.6, 0.83], [0.67, 0.76], [0.71, 0.6], [0.73, 0.42]], width: 0.046 },
    { line: [[0.28, 0.5], [0.39, 0.465], [0.5, 0.455], [0.61, 0.465], [0.72, 0.5]], width: 0.03 },
    // The brim, curled up at the sides.
    { line: [[0.03, 0.62], [0.12, 0.49], [0.27, 0.41], [0.39, 0.375], [0.5, 0.365], [0.61, 0.375], [0.73, 0.41], [0.88, 0.49], [0.97, 0.62], [0.94, 0.44], [0.84, 0.3], [0.68, 0.21], [0.5, 0.18], [0.32, 0.21], [0.16, 0.3], [0.06, 0.44], [0.03, 0.62]], width: 0.046 },
  ],
  // Tipped in greeting.
  motion: [
    { kind: 'shift', seconds: 3, y: 0.05 },
    { kind: 'rock', seconds: 3, degrees: 9 },
  ],
};
