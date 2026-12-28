import type { Piece, Shape, XY } from './shape';

const FOLDS = 9;
/** The upper part, seen from the side: an egg with a bump for each fold that comes to its edge. */
const edge = Array.from({ length: 109 }, (_, i): XY => {
  const angle = (i / 108) * Math.PI * 2;
  const bump = 0.94 + 0.09 * Math.abs(Math.sin((angle * FOLDS) / 2));
  const flat = Math.sin(angle) < 0 ? 0.72 : 1;
  return [0.49 + 0.45 * bump * Math.cos(angle), 0.55 + 0.38 * bump * flat * Math.sin(angle)];
});
const folds: XY[][] = [
  [[0.2, 0.72], [0.27, 0.61], [0.2, 0.52], [0.27, 0.42]],
  [[0.38, 0.84], [0.42, 0.72], [0.35, 0.64], [0.41, 0.53], [0.36, 0.44]],
  // The one that parts the front from the back.
  [[0.56, 0.86], [0.52, 0.74], [0.59, 0.64], [0.53, 0.52], [0.6, 0.41]],
  [[0.75, 0.76], [0.69, 0.66], [0.77, 0.57], [0.7, 0.46]],
];

export const brain: Shape = {
  id: 'brain',
  label: 'Brain',
  family: 'data',
  keywords: ['remembered', 'noted', "i'll remember", 'i will remember'],
  // Not "memory", which is a computer's here.
  weak: ['remember'],
  except: ['as noted', 'noted above'],
  outline: [
    { line: edge, width: 0.045, weight: 1.2 },
    // The lobe at the back underneath, and the stem.
    { arc: [0.74, 0.23, 0.15, 60, -190], ry: 0.11, width: 0.04 },
    { line: [[0.66, 0.24], [0.86, 0.24]], width: 0.02 },
    { line: [[0.48, 0.27], [0.55, 0.03], [0.64, 0.05], [0.6, 0.2]], width: 0.035 },
    ...folds.map((line, i): Piece => ({ line, width: 0.04, weight: 1.4, part: `fold${i + 1}` })),
  ],
  motion: { kind: 'signal', parts: folds.map((_, i) => `fold${i + 1}`), seconds: 3.6, low: 0.25 },
};
