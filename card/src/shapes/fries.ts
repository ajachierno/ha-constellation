import type { Piece, Shape } from './shape';

/** Each fry: its left side, its foot and its top, and how far it leans over. */
const sticks = ([[0.2, 0.52, 0.77, -0.05], [0.32, 0.47, 0.92, -0.03], [0.45, 0.45, 0.83, 0], [0.57, 0.47, 0.95, 0.03], [0.69, 0.51, 0.8, 0.06]] as const).map(
  ([x, foot, top, lean], i): Piece => ({
    line: [[x, foot], [x + lean, top], [x + lean + 0.1, top], [x + 0.1, foot]],
    width: 0.034,
    ...(i % 2 ? { part: 'tall' } : {}),
  }),
);

export const fries: Shape = {
  id: 'fries',
  label: 'Fries',
  family: 'home',
  keywords: ['fries', 'french fries', 'fast food', 'takeout', 'air fryer'],
  outline: [
    // The carton, scooped out at the front.
    { line: [[0.13, 0.56], [0.23, 0.05], [0.77, 0.05], [0.87, 0.56], [0.77, 0.49], [0.64, 0.445], [0.5, 0.43], [0.36, 0.445], [0.23, 0.49], [0.13, 0.56]], width: 0.045 },
    ...sticks,
  ],
  motion: { kind: 'shift', part: 'tall', seconds: 2.6, y: 0.04 },
};
