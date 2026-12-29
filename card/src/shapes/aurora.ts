import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A curtain of light: a hem that waves across the sky, a softer edge above it, and the folds between. */
function curtain(from: number, to: number, hem: (x: number) => number, high: number, folds: number, part: string): Piece[] {
  const at = (t: number, up: number): XY => {
    const x = from + (to - from) * t;
    return [x + up * 0.03, hem(x) + up * high];
  };
  const edge = (up: number): XY[] => Array.from({ length: 33 }, (_, i) => at(i / 32, up));
  return [
    { line: edge(0), width: 0.046, weight: 1.3, part },
    { line: edge(1), width: 0.022, part },
    ...Array.from({ length: folds }, (_, i): Piece => ({ line: [at(i / (folds - 1), 0), at(i / (folds - 1), 1)], width: 0.022, part })),
  ];
}
const pine = (x: number, base: number, height: number): Piece => ({
  line: [[x - height * 0.32, base], [x, base + height], [x + height * 0.32, base], [x - height * 0.32, base]],
  width: 0.03,
});

export const aurora: Shape = {
  id: 'aurora',
  label: 'Northern lights',
  family: 'weather',
  keywords: ['aurora', 'auroras', 'aurora borealis', 'northern lights', 'southern lights', 'solar storm', 'geomagnetic storm'],
  outline: [
    ...curtain(0.03, 0.94, (x) => 0.43 + 0.07 * Math.sin((x - 0.03) * 10.5), 0.22, 11, 'near'),
    ...curtain(0.3, 0.92, (x) => 0.8 + 0.045 * Math.sin((x - 0.45) * 11), 0.13, 8, 'far'),
    { fill: disc(0.1, 0.9, 0.018), weight: 2 },
    { fill: disc(0.2, 0.8, 0.014), weight: 2 },
    // The hills and the trees.
    { line: [[0.02, 0.05], [0.2, 0.11], [0.42, 0.06], [0.68, 0.13], [0.98, 0.05]], width: 0.042 },
    pine(0.14, 0.11, 0.18),
    pine(0.27, 0.11, 0.13),
    pine(0.78, 0.13, 0.19),
  ],
  // The two curtains drift past each other.
  motion: [
    { kind: 'bob', part: 'near', seconds: 4.4, x: 0.02 },
    { kind: 'signal', parts: ['near', 'far'], seconds: 4.4, low: 0.4 },
  ],
};
