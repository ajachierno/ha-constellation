import { rounded } from './draw';
import type { Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.4];
const heart = Array.from({ length: 49 }, (_, i): XY => {
  const t = (i / 48) * Math.PI * 2;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return [0.5 + (16 * Math.sin(t) ** 3) / 56, 0.42 + y / 56];
});

export const defibrillator: Shape = {
  id: 'defibrillator',
  label: 'Defibrillator',
  family: 'warning',
  keywords: ['defibrillator', 'defibrillators', 'aed machine', 'heart attack', 'heart attacks', 'cardiac arrest', 'cardiac', 'pacemaker', 'cardiologist'],
  outline: [
    // The case and its handle.
    { line: rounded(0.05, 0.05, 0.95, 0.77, 0.08), width: 0.047 },
    { line: [[0.32, 0.77], [0.32, 0.89], [0.37, 0.94], [0.63, 0.94], [0.68, 0.89], [0.68, 0.77]], width: 0.044 },
    // The heart, and the bolt in it.
    { line: heart, width: 0.04, part: 'heart' },
    { line: [[0.54, 0.6], [0.43, 0.41], [0.56, 0.41], [0.47, 0.22]], width: 0.04, weight: 1.4, part: 'heart' },
  ],
  motion: { kind: 'pulse', part: 'heart', centre: MIDDLE, seconds: 1.2, amount: 0.1 },
};
