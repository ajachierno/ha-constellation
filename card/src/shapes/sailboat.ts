import type { Shape, XY } from './shape';

const wave = (y: number, from: number, to: number): XY[] =>
  Array.from({ length: 33 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 32;
    return [x, y + 0.02 * Math.sin(x * 26)];
  });

export const sailboat: Shape = {
  id: 'sailboat',
  label: 'Sailboat',
  family: 'travel',
  keywords: ['sailboat', 'sailboats', 'sailing', 'sail', 'sails', 'regatta'],
  outline: [
    { line: [[0.48, 0.32], [0.48, 0.98]], width: 0.036, part: 'boat' },
    { line: [[0.54, 0.94], [0.9, 0.4], [0.54, 0.4], [0.54, 0.94]], width: 0.036, part: 'boat' },
    { line: [[0.42, 0.84], [0.14, 0.4], [0.42, 0.4], [0.42, 0.84]], width: 0.036, part: 'boat' },
    { line: [[0.08, 0.32], [0.92, 0.32], [0.78, 0.15], [0.22, 0.15], [0.08, 0.32]], width: 0.045, part: 'boat' },
    { line: wave(0.05, 0.06, 0.94), width: 0.03, part: 'sea' },
  ],
  motion: [
    { kind: 'bob', seconds: 3, x: 0.03, part: 'sea' },
    { kind: 'rock', seconds: 4, degrees: 7 },
  ],
};
