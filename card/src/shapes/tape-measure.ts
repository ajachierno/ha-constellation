import type { Piece, Shape } from './shape';

const marks = [0.71, 0.78, 0.85, 0.92].map((x, i): Piece => ({
  line: [[x, 0.29], [x, i % 2 ? 0.2 : 0.235]],
  width: 0.02,
  part: 'tape',
}));

export const tapeMeasure: Shape = {
  id: 'tape-measure',
  label: 'Tape measure',
  family: 'tools',
  keywords: ['tape measure', 'measuring tape', 'measurement', 'measurements', 'square feet', 'square footage'],
  weak: ['measure', 'measured', 'dimensions'],
  outline: [
    // The case: round at the top, square at the foot where the tape comes out.
    { line: [[0.03, 0.15], [0.64, 0.15], [0.64, 0.56]], width: 0.048 },
    { arc: [0.335, 0.56, 0.305, 0, 180], width: 0.048 },
    { line: [[0.03, 0.56], [0.03, 0.15]], width: 0.048 },
    { arc: [0.335, 0.53, 0.16, 0, 360], width: 0.035 },
    // The tape and the hook at its end.
    { line: [[0.64, 0.29], [0.97, 0.29], [0.97, 0.08]], width: 0.036, part: 'tape' },
    { line: [[0.64, 0.15], [0.97, 0.15]], width: 0.03, part: 'tape' },
    ...marks,
  ],
  motion: { kind: 'shift', part: 'tape', seconds: 2.8, x: -0.12 },
};
