import type { Piece, Shape, XY } from './shape';

/** One loop of wire hanging from the handle, widest low down. */
const loop = (half: number, width: number): Piece => ({
  line: Array.from({ length: 41 }, (_, i): XY => {
    const angle = (i / 40) * Math.PI * 2;
    return [0.5 + half * Math.sin(angle) * Math.sin(angle / 2) * 1.3, 0.6 - 0.56 * ((1 - Math.cos(angle)) / 2)];
  }),
  width,
});

export const whisk: Shape = {
  id: 'whisk',
  label: 'Whisk',
  family: 'home',
  keywords: ['whisk', 'whisks', 'whisking', 'whisked', 'beat the eggs', 'egg whites'],
  except: ['whisk away', 'whisk you', 'whisked away', 'whisked off'],
  outline: [
    loop(0.27, 0.036),
    loop(0.15, 0.03),
    { line: [[0.5, 0.6], [0.5, 0.04]], width: 0.026 },
    { line: [[0.44, 0.6], [0.56, 0.6], [0.56, 0.67], [0.44, 0.67], [0.44, 0.6]], width: 0.034 },
    { line: [[0.46, 0.67], [0.45, 0.92], [0.47, 0.96], [0.53, 0.96], [0.55, 0.92], [0.54, 0.67]], width: 0.04 },
  ],
  motion: { kind: 'rock', seconds: 1.8, degrees: 14 },
};
