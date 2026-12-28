import { around } from './draw';
import type { Act, Marks } from './marks';
import type { Piece, Shape } from './shape';

const LOOP = 4.8;
const RADIUS = 0.085;
/** Forward, back past where it began, and home. */
const roll = (by: number): Marks => [[0, 0], [1.2, by], [3.6, -by], [LOOP, 0]];
const FAR = 0.08;

const wheels = ([[0.38, 0.13], [0.78, 0.13]] as const).map((centre, i) => {
  const part = `wheel${i + 1}`;
  const pieces: Piece[] = [
    { arc: [...centre, RADIUS, 0, 360], width: 0.035, weight: 1.3, part },
    ...[0, 90].map((turn): Piece => ({ line: [around(centre, 0.07, turn), around(centre, 0.07, turn + 180)], width: 0.018, part })),
  ];
  // It turns as far as it rolls.
  const act: Act = { x: roll(FAR), turn: roll(((-FAR / RADIUS) * 180) / Math.PI), pivot: centre };
  return { part, pieces, act };
});

export const cart: Shape = {
  id: 'cart',
  label: 'Shopping cart',
  family: 'money',
  keywords: ['cart', 'shopping list'],
  weak: ['orders', 'ordered'],
  outline: [
    // The handle, down the back of the basket and along under it.
    { line: [[0.02, 0.9], [0.14, 0.9], [0.32, 0.28], [0.84, 0.28]], width: 0.045, part: 'cart' },
    { line: [[0.18, 0.76], [0.97, 0.76], [0.86, 0.4], [0.29, 0.4]], width: 0.04, part: 'cart' },
    { line: [[0.23, 0.58], [0.91, 0.58]], width: 0.02, part: 'cart' },
    ...([[0.4, 0.42], [0.58, 0.58], [0.77, 0.74]] as const).map(([top, foot]): Piece => ({ line: [[top, 0.75], [foot, 0.41]], width: 0.02, part: 'cart' })),
    ...wheels.flatMap(({ pieces }) => pieces),
  ],
  motion: { kind: 'acts', seconds: LOOP, acts: { cart: { x: roll(FAR) }, ...Object.fromEntries(wheels.map(({ part, act }) => [part, act])) } },
};
