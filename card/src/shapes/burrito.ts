import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** Leans the upright drawing over to the right. */
const lean = (points: readonly XY[]): XY[] =>
  points.map(([x, y]) => {
    const across = around([0.49, 0.51], (x - 0.5) * 0.96, -24);
    return around(across, (y - 0.5) * 0.96, 66);
  });
const oval = (cx: number, cy: number, rx: number, ry: number, from: number, to: number): XY[] =>
  Array.from({ length: 21 }, (_, i): XY => {
    const angle = ((from + ((to - from) * i) / 20) * Math.PI) / 180;
    return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)];
  });
const filling = ([[0.37, 0.82], [0.5, 0.86], [0.63, 0.82]] as const).map(
  ([x, y]): Piece => ({ line: lean(oval(x, y, 0.075, 0.075, -10, 190)), width: 0.034 }),
);

export const burrito: Shape = {
  id: 'burrito',
  label: 'Burrito',
  family: 'home',
  keywords: ['burritos', 'burrito', 'breakfast burrito', 'breakfast burritos', 'burrito bowl', 'bean burrito', 'chicken burrito', 'tortilla', 'tortillas', 'burrito wrap'],
  outline: [
    { line: lean(oval(0.5, 0.8, 0.22, 0.07, 0, 360)), width: 0.04 },
    ...filling,
    { line: lean([[0.28, 0.8], [0.28, 0.5]]), width: 0.044 },
    { line: lean([[0.72, 0.8], [0.72, 0.5]]), width: 0.044 },
    // Where the tortilla laps over.
    { line: lean([[0.6, 0.73], [0.54, 0.62], [0.52, 0.5]]), width: 0.03 },
    // The foil round the lower half.
    { line: lean([[0.25, 0.52], [0.33, 0.46], [0.41, 0.52], [0.5, 0.46], [0.59, 0.52], [0.67, 0.46], [0.75, 0.52], [0.74, 0.16], [0.71, 0.09], [0.64, 0.05], [0.36, 0.05], [0.29, 0.09], [0.26, 0.16], [0.25, 0.52]]), width: 0.042 },
    { line: lean([[0.36, 0.34], [0.46, 0.24]]), width: 0.026 },
    { line: lean([[0.55, 0.36], [0.65, 0.27]]), width: 0.026 },
    { line: lean([[0.44, 0.14], [0.57, 0.17]]), width: 0.026 },
  ],
  motion: { kind: 'rock', seconds: 3, degrees: 10 },
};
