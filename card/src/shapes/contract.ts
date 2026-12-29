import type { Shape, XY } from './shape';

/** A point `along` the pen from its tip, and `out` to its left. */
const pen = (along: number, out: number): XY => [0.52 + (along - out) * Math.SQRT1_2, 0.19 + (along + out) * Math.SQRT1_2];

export const contract: Shape = {
  id: 'contract',
  label: 'Contract',
  family: 'money',
  keywords: ['contract', 'contracts', 'sign the contract', 'the lease', 'lease agreement', 'rental agreement', 'signature', 'signatures', 'paperwork', 'terms and conditions', 'sign here'],
  except: ['signature dish', 'signature dishes'],
  outline: [
    // The page, with a gap where the pen crosses it.
    { line: [[0.76, 0.6], [0.76, 0.97], [0.06, 0.97], [0.06, 0.03], [0.76, 0.03], [0.76, 0.27]], width: 0.042 },
    { line: [[0.26, 0.84], [0.56, 0.84]], width: 0.042 },
    { line: [[0.17, 0.7], [0.65, 0.7]], width: 0.028 },
    { line: [[0.17, 0.59], [0.65, 0.59]], width: 0.028 },
    { line: [[0.17, 0.48], [0.56, 0.48]], width: 0.028 },
    // The name being signed.
    { line: [[0.15, 0.19], [0.2, 0.32], [0.23, 0.32], [0.21, 0.18], [0.27, 0.25], [0.3, 0.19], [0.34, 0.26], [0.37, 0.19], [0.42, 0.24], [0.45, 0.18]], width: 0.026, weight: 1.3 },
    { line: [[0.15, 0.12], [0.62, 0.12]], width: 0.02 },
    { line: [pen(0, 0), pen(0.13, 0.055), pen(0.62, 0.055), pen(0.62, -0.055), pen(0.13, -0.055), pen(0, 0)], width: 0.036, part: 'pen' },
    { line: [pen(0.13, 0.055), pen(0.13, -0.055)], width: 0.026, part: 'pen' },
    { line: [pen(0.5, 0.055), pen(0.5, -0.055)], width: 0.026, part: 'pen' },
  ],
  motion: { kind: 'bob', part: 'pen', seconds: 1.8, x: 0.02, y: 0.012 },
};
