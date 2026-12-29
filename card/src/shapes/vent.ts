import type { Piece, Shape, XY } from './shape';

/** A place on the grille, lying flat on the floor: across it and back from its near edge, each from 0 to 1. */
const on = (across: number, back: number): XY => {
  const inset = 0.17 * back;
  return [0.03 + inset + across * (0.94 - 2 * inset), 0.04 + 0.34 * back];
};
const slats = Array.from({ length: 8 }, (_, i): Piece => {
  const across = 0.12 + (i * 0.76) / 7;
  return { line: [on(across, 0.2), on(across, 0.8)], width: 0.032 };
});
/** Air on its way up, with an arrow's head. */
const air = (x: number, top: number, part: string): Piece[] => [
  { line: Array.from({ length: 17 }, (_, i): XY => [x + 0.035 * Math.sin((i / 16) * Math.PI * 2), 0.47 + (i / 16) * (top - 0.47)]), width: 0.036, weight: 1.2, part },
  { line: [[x - 0.06, top - 0.07], [x, top], [x + 0.06, top - 0.07]], width: 0.036, weight: 1.2, part },
];

export const vent: Shape = {
  id: 'vent',
  label: 'Air vent',
  family: 'home',
  keywords: ['air vent', 'air vents', 'floor vent', 'floor vents', 'ceiling vent', 'smart vent', 'smart vents', 'air duct', 'air ducts', 'airflow'],
  weak: ['vent', 'vents'],
  outline: [
    { line: [on(0, 0), on(1, 0), on(1, 1), on(0, 1), on(0, 0)], width: 0.044 },
    ...slats,
    ...air(0.24, 0.82, 'air1'),
    ...air(0.5, 0.92, 'air2'),
    ...air(0.76, 0.82, 'air3'),
  ],
  motion: { kind: 'fall', parts: ['air2', 'air1', 'air3'], seconds: 2.8, distance: -0.07 },
};
