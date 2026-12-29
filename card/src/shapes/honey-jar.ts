import { around, mirrored, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = (28 * Math.PI) / 180;
/** A point on the dipper, `along` its handle from the middle of its head. */
const dipper = (along: number, across: number): XY => [
  0.42 + along * Math.cos(TILT) - across * Math.sin(TILT),
  0.8 + along * Math.sin(TILT) + across * Math.cos(TILT),
];
const head = Array.from({ length: 25 }, (_, i): XY => {
  const [x, y] = around([0, 0], 1, i * 15);
  return dipper(0.155 * x, 0.1 * y);
});
const ridges = [-0.075, 0, 0.075].map((along): Piece => {
  const half = 0.1 * Math.sqrt(1 - (along / 0.155) ** 2);
  return { line: [dipper(along, -half), dipper(along, half)], width: 0.026 };
});

export const honeyJar: Shape = {
  id: 'honey-jar',
  label: 'Honey jar',
  family: 'home',
  keywords: ['honey', 'honey jar', 'honey pot', 'spoonful of honey'],
  except: ['hi honey', 'hey honey', 'oh honey', 'honey badger', 'honey do list'],
  outline: [
    { line: rounded(0.2, 0.45, 0.8, 0.54, 0.03), width: 0.038 },
    ...mirrored([[0.74, 0.45], [0.83, 0.38], [0.88, 0.28], [0.86, 0.16], [0.78, 0.07], [0.68, 0.04], [0.5, 0.04]], { width: 0.045 }),
    { line: Array.from({ length: 7 }, (_, i) => around([0.5, 0.25], 0.13, i * 60 + 30)), width: 0.032 },
    { line: head, width: 0.036 },
    ...ridges,
    { line: [dipper(0.155, 0), dipper(0.38, 0)], width: 0.045 },
    { line: [[0.36, 0.66], [0.36, 0.59]], width: 0.036, part: 'drip' },
  ],
  motion: { kind: 'fall', parts: ['drip'], seconds: 2.4, distance: 0.07 },
};
