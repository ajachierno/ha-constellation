import type { Piece, Shape, XY } from './shape';

const candles = [0.32, 0.5, 0.68].flatMap((x, i): Piece[] => [
  { line: [[x, 0.61], [x, 0.76]], width: 0.034 },
  {
    line: [[x, 0.81], [x - 0.03, 0.85], [x - 0.022, 0.89], [x, 0.95], [x + 0.022, 0.89], [x + 0.03, 0.85], [x, 0.81]],
    width: 0.022,
    weight: 1.5,
    part: `flame${i + 1}`,
  },
]);
/** Icing that hangs over the side in rounded drips. */
const icing = Array.from({ length: 61 }, (_, i): XY => [0.13 + (i / 60) * 0.74, 0.42 - 0.055 * Math.abs(Math.sin((i / 60) * Math.PI * 5))]);

export const cake: Shape = {
  id: 'cake',
  label: 'Cake',
  family: 'good news',
  keywords: ['cake', 'cakes', 'birthday cake', 'dessert', 'desserts'],
  weak: [],
  except: ['piece of cake', 'icing on the cake', 'takes the cake'],
  outline: [
    { line: [[0.13, 0.1], [0.13, 0.54], [0.15, 0.58], [0.19, 0.6], [0.81, 0.6], [0.85, 0.58], [0.87, 0.54], [0.87, 0.1]], width: 0.045 },
    { line: icing, width: 0.034 },
    { line: [[0.13, 0.22], [0.87, 0.22]], width: 0.022 },
    { line: [[0.04, 0.08], [0.96, 0.08]], width: 0.045 },
    ...candles,
 ],
  motion: { kind: 'signal', parts: ['flame1', 'flame3', 'flame2'], seconds: 2.2, low: 0.4 },
};
