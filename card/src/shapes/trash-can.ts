import type { Piece, Shape } from './shape';

export const trashCan: Shape = {
  id: 'trash-can',
  label: 'Trash can',
  family: 'home',
  keywords: ['trash', 'trash can', 'trash cans', 'garbage', 'garbage can', 'rubbish', 'bin day', 'wastebasket'],
  outline: [
    // The lid and its handle.
    { line: [[0.12, 0.79], [0.88, 0.79]], width: 0.06, part: 'lid' },
    { line: [[0.38, 0.79], [0.38, 0.9], [0.62, 0.9], [0.62, 0.79]], width: 0.045, part: 'lid' },
    { line: [[0.19, 0.7], [0.26, 0.05], [0.74, 0.05], [0.81, 0.7], [0.19, 0.7]], width: 0.05 },
    ...([[0.36, 0.385], [0.5, 0.5], [0.64, 0.615]] as const).map(([top, foot]): Piece => ({ line: [[top, 0.58], [foot, 0.17]], width: 0.036 })),
 ],
  motion: { kind: 'shift', part: 'lid', seconds: 2.6, y: 0.07 },
};
