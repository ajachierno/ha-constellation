import type { Piece, Shape, XY } from './shape';

const steam = (x: number, y: number, part: string): Piece => ({
  line: ([[0, 0], [0.03, 0.05], [0, 0.1], [-0.02, 0.15], [0.01, 0.2]] as const).map(([dx, dy]): XY => [x + dx, y + dy]),
  width: 0.026,
  part,
});

export const iron: Shape = {
  id: 'iron',
  label: 'Clothes iron',
  family: 'home',
  // The bare word is as often the metal.
  keywords: ['ironing', 'clothes iron', 'steam iron', 'iron is on', 'iron is off', 'iron is still on', 'turn off the iron', 'left the iron on', 'unplug the iron', 'iron your shirt'],
  except: ['ironing out'],
  // From the side, its point to the left.
  outline: [
    { line: [[0.03, 0.16], [0.92, 0.16], [0.92, 0.24], [0.06, 0.24], [0.03, 0.16]], width: 0.036 },
    { line: [[0.06, 0.24], [0.13, 0.35], [0.24, 0.45], [0.38, 0.51], [0.88, 0.53], [0.9, 0.24]], width: 0.045 },
    // The handle.
    { line: [[0.88, 0.53], [0.9, 0.68], [0.86, 0.76], [0.78, 0.78], [0.42, 0.78], [0.35, 0.75], [0.34, 0.69], [0.4, 0.66], [0.72, 0.66], [0.74, 0.53]], width: 0.042 },
    { line: [[0.42, 0.52], [0.45, 0.66]], width: 0.034 },
    { arc: [0.6, 0.38, 0.07, 0, 360], width: 0.028 },
    { line: [[0.6, 0.38], [0.63, 0.42]], width: 0.022 },
    // The cord.
    { line: [[0.9, 0.68], [0.95, 0.73], [0.96, 0.82], [0.92, 0.9], [0.94, 0.97]], width: 0.026 },
    steam(0.08, 0.5, 'steam1'),
    steam(0.18, 0.62, 'steam2'),
  ],
  motion: { kind: 'fall', parts: ['steam1', 'steam2'], seconds: 2.8, distance: -0.08 },
};
