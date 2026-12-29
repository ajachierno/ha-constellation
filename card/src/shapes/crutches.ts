import type { Piece, Shape, XY } from './shape';

/** One crutch standing at `x`, leaning by `lean` from its foot to its top. */
const crutch = (x: number, lean: number): Piece[] => {
  const at = (across: number, y: number): XY => [x + across + lean * (y - 0.5), y];
  return [
    // The pad under the arm.
    { line: [at(-0.13, 0.93), at(-0.06, 0.955), at(0.06, 0.955), at(0.13, 0.93)], width: 0.06 },
    // The two sides, meeting in one leg.
    { line: [at(-0.095, 0.93), at(-0.095, 0.5), at(0, 0.27), at(0, 0.06)], width: 0.036 },
    { line: [at(0.095, 0.93), at(0.095, 0.5), at(0, 0.27)], width: 0.036 },
    // The grip, a brace and the rubber foot.
    { line: [at(-0.095, 0.62), at(0.095, 0.62)], width: 0.046 },
    { line: [at(-0.06, 0.41), at(0.06, 0.41)], width: 0.024 },
    { line: [at(-0.035, 0.05), at(0.035, 0.05)], width: 0.05 },
  ];
};

export const crutches: Shape = {
  id: 'crutches',
  label: 'Crutches',
  family: 'home',
  keywords: ['crutches', 'crutch', 'sprained ankle', 'twisted ankle', 'broken leg', 'broken ankle', 'broken foot', 'walking stick', 'walking cane', 'physical therapy'],
  outline: [...crutch(0.28, -0.12), ...crutch(0.72, 0.12)],
  motion: { kind: 'rock', seconds: 2.6, degrees: 7 },
};
