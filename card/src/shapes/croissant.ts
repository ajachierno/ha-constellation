import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.27];
const [FROM, TO, FOLDS] = [205, -25, 7];
/** Half the thickness, from the left horn (0) to the right one (1). */
const half = (k: number) => 0.035 + 0.15 * Math.sin(k * Math.PI) ** 1.3;
const at = (k: number, out: number) => around(MIDDLE, 0.355 + out * half(k), FROM + (TO - FROM) * k);
const back = Array.from({ length: FOLDS * 8 + 1 }, (_, i): XY => {
  const k = i / (FOLDS * 8);
  return around(at(k, 1), 0.028 * Math.abs(Math.sin(k * FOLDS * Math.PI)), FROM + (TO - FROM) * k);
});
const belly = Array.from({ length: 41 }, (_, i) => at(i / 40, -1));
// The folds lean towards the horns.
const folds = Array.from({ length: FOLDS - 1 }, (_, i): Piece => {
  const k = (i + 1) / FOLDS;
  const lean = (k - 0.5) * 0.16;
  return { line: [at(k, 1), at(k + lean * 0.65, 0.2), at(k + lean, -1)], width: 0.034 };
});

export const croissant: Shape = {
  id: 'croissant',
  label: 'Croissant',
  family: 'home',
  keywords: ['croissant', 'croissants', 'pastry', 'pastries', 'french pastry'],
  outline: [
    { line: [...belly.slice().reverse(), ...back, belly[40]!], width: 0.044 },
    ...folds,
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 11 },
};
