import type { Shape, XY } from './shape';

const LEAN = (50 * Math.PI) / 180;
/** A place on the bottle: `up` from its nozzle, and `side` to the right of it. */
const at = (up: number, side: number): XY => [
  0.26 + up * Math.cos(LEAN) + side * Math.sin(LEAN),
  0.22 + up * Math.sin(LEAN) - side * Math.cos(LEAN),
];

/** A glue bottle tipped over, laying down a wavy line. */
export const glue: Shape = {
  id: 'glue',
  label: 'Glue bottle',
  family: 'tools',
  keywords: ['glue', 'glued', 'super glue', 'superglue', 'wood glue', 'glue stick', 'glue gun', 'adhesive', 'epoxy'],
  except: ['glued to the', 'glued to your', 'glued to my', 'glued to his', 'glued to her', 'glued to their'],
  outline: [
    // The nozzle and its collar.
    { line: [at(0.2, -0.07), at(0, -0.018), at(0, 0.018), at(0.2, 0.07)], width: 0.034, part: 'bottle' },
    { line: [at(0.2, -0.1), at(0.27, -0.1), at(0.27, 0.1), at(0.2, 0.1), at(0.2, -0.1)], width: 0.034, part: 'bottle' },
    // The bottle and its label.
    { line: [at(0.27, -0.08), at(0.36, -0.18), at(0.74, -0.18), at(0.78, -0.14), at(0.78, 0.14), at(0.74, 0.18), at(0.36, 0.18), at(0.27, 0.08)], width: 0.045, weight: 1.2, part: 'bottle' },
    { line: [at(0.42, -0.18), at(0.42, 0.18)], width: 0.026, part: 'bottle' },
    { line: [at(0.68, -0.18), at(0.68, 0.18)], width: 0.026, part: 'bottle' },
    // The glue.
    { line: [[0.26, 0.2], [0.24, 0.13], [0.16, 0.09], [0.07, 0.12]], width: 0.05 },
    { line: Array.from({ length: 25 }, (_, i): XY => [0.24 + i * 0.03, 0.09 + 0.035 * Math.sin((i * Math.PI) / 4)]), width: 0.045 },
  ],
  motion: { kind: 'bob', part: 'bottle', seconds: 2, x: 0.02, y: 0.01 },
};
