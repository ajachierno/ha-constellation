import type { Piece, Shape } from './shape';

/** The middle and the width of each bar. */
const bars = ([[0.19, 0.045], [0.27, 0.02], [0.35, 0.05], [0.44, 0.02], [0.51, 0.02], [0.6, 0.055], [0.68, 0.02], [0.75, 0.02], [0.82, 0.04]] as const).map(
  ([x, width]): Piece => ({ line: [[x, 0.22], [x, 0.78]], width }),
);

export const barcode: Shape = {
  id: 'barcode',
  label: 'Barcode',
  family: 'data',
  keywords: ['barcode', 'barcodes', 'bar code', 'scan the code', 'scan the label', 'serial number', 'model number'],
  weak: ['scan', 'scanned'],
  outline: [
    ...bars,
    // The corners of the scanner's view.
    { line: [[0.04, 0.72], [0.04, 0.92], [0.24, 0.92]], width: 0.036 },
    { line: [[0.76, 0.92], [0.96, 0.92], [0.96, 0.72]], width: 0.036 },
    { line: [[0.96, 0.28], [0.96, 0.08], [0.76, 0.08]], width: 0.036 },
    { line: [[0.24, 0.08], [0.04, 0.08], [0.04, 0.28]], width: 0.036 },
    { line: [[0.04, 0.5], [0.96, 0.5]], width: 0.026, weight: 1.4, part: 'beam' },
  ],
  motion: { kind: 'bob', part: 'beam', seconds: 2.8, y: 0.24 },
};
