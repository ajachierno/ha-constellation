import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** Four rows of three; the ones named light up in turn. */
const PRESSED: Readonly<Record<string, string>> = { '1,0': 'key1', '2,2': 'key2', '0,1': 'key3', '2,3': 'key4' };
const keys = [0.52, 0.395, 0.27, 0.145].flatMap((y, row) =>
  [0.31, 0.5, 0.69].map((x, column): Piece => {
    const part = PRESSED[`${column},${row}`];
    return { line: [[x - 0.03, y], [x + 0.03, y]], width: 0.06, weight: 1.6, ...(part ? { part } : {}) };
  }),
);

export const calculator: Shape = {
  id: 'calculator',
  label: 'Calculator',
  family: 'data',
  keywords: ['calculator', 'calculate', 'calculated', 'calculation', 'calculations', 'multiplied by', 'divided by', 'square root', 'math'],
  weak: ['equals', 'sum'],
  outline: [
    { line: rounded(0.16, 0.03, 0.84, 0.97, 0.07), width: 0.045 },
    { line: rounded(0.27, 0.67, 0.73, 0.86, 0.025), width: 0.032 },
    ...keys,
  ],
  motion: { kind: 'signal', parts: ['key1', 'key2', 'key3', 'key4'], seconds: 2.8, low: 0.35 },
};
