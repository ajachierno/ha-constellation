import type { Piece, Shape, XY } from './shape';

const box = (left: number, bottom: number, size: number): XY[] => [
  [left, bottom], [left + size, bottom], [left + size, bottom + size], [left, bottom + size], [left, bottom],
];
const corners = ([[0.06, 0.62], [0.62, 0.62], [0.06, 0.06]] as const).flatMap(([x, y]): Piece[] => [
  { line: box(x, y, 0.32), width: 0.046 },
  { fill: box(x + 0.1, y + 0.1, 0.12), weight: 0.9 },
]);
/** Runs of squares: from, to and height. */
const runs = ([
  [0.49, 0.49, 0.92], [0.49, 0.49, 0.71], [0.08, 0.2, 0.5], [0.34, 0.49, 0.5], [0.64, 0.71, 0.5], [0.92, 0.92, 0.5],
  [0.49, 0.56, 0.36], [0.78, 0.85, 0.36], [0.63, 0.7, 0.22], [0.92, 0.92, 0.22], [0.49, 0.49, 0.15], [0.63, 0.63, 0.08], [0.78, 0.92, 0.08],
] as const).map(([from, to, y], i): Piece => ({
  line: [[from - 0.03, y], [to + 0.03, y]],
  width: 0.06,
  weight: 1.5,
  part: `run${(i % 4) + 1}`,
}));

export const qrCode: Shape = {
  id: 'qr-code',
  label: 'Qr code',
  family: 'data',
  keywords: ['qr code', 'qr codes', 'pairing code'],
  outline: [...corners, ...runs],
  motion: { kind: 'signal', parts: ['run1', 'run2', 'run3', 'run4'], seconds: 2.8, low: 0.35 },
};
