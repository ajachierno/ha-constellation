import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const LEAN = (-28 * Math.PI) / 180;
/** A point `up` the tube from the middle of its round end, and `across` it. */
const at = (across: number, up: number): XY => [
  0.31 + across * Math.cos(LEAN) - up * Math.sin(LEAN),
  0.19 + across * Math.sin(LEAN) + up * Math.cos(LEAN),
];
const HALF = 0.135;
const glass = [at(-HALF, 0.74), ...Array.from({ length: 13 }, (_, i) => around([0, 0], HALF, 180 + i * 15)).map(([x, y]) => at(x, y)), at(HALF, 0.74)];
/** How far up a side of the tube the level top of the liquid meets it. */
const level = (across: number) => (0.52 - 0.19 - across * Math.sin(LEAN)) / Math.cos(LEAN);
const bubble = (across: number, up: number, radius: number, i: number): Piece => ({
  arc: [...at(across, up), radius, 0, 360],
  width: 0.022,
  weight: 1.4,
  part: `bubble${i}`,
});

export const testTube: Shape = {
  id: 'test-tube',
  label: 'Test tube',
  family: 'data',
  keywords: ['test tube', 'test tubes', 'vial', 'vials', 'blood sample', 'blood samples', 'lab sample', 'lab samples'],
  outline: [
    { line: glass, width: 0.046 },
    { line: [at(-0.19, 0.76), at(0.19, 0.76)], width: 0.052 },
    { line: [at(-HALF, level(-HALF)), at(HALF, level(HALF))], width: 0.034 },
    bubble(-0.03, 0.02, 0.04, 1),
    bubble(0.045, 0.15, 0.03, 2),
    bubble(-0.05, 0.22, 0.024, 3),
    // Two marks on the glass.
    { line: [at(HALF, 0.56), at(HALF - 0.08, 0.56)], width: 0.022 },
    { line: [at(HALF, 0.64), at(HALF - 0.08, 0.64)], width: 0.022 },
  ],
  motion: [
    { kind: 'rock', seconds: 4, degrees: 6 },
    { kind: 'signal', parts: ['bubble1', 'bubble2', 'bubble3'], seconds: 2.4, low: 0.2 },
  ],
};
