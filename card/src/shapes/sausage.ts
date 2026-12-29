import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const BEND: XY = [0.5, 0.84];
const [LEFT, RIGHT] = [around(BEND, 0.42, 215), around(BEND, 0.42, 325)];
const scores = [238, 259, 280, 301].map((turn): Piece => ({ line: [around(BEND, 0.35, turn - 3), around(BEND, 0.49, turn + 3)], width: 0.034 }));
/** The twist of skin at an end. */
const twist = (end: XY, turn: number): Piece => ({
  line: [around(end, 0.13, turn), around(around(end, 0.13, turn), 0.07, turn + 38), around(around(end, 0.13, turn), 0.07, turn - 38), around(end, 0.13, turn)],
  width: 0.03,
});

export const sausage: Shape = {
  id: 'sausage',
  label: 'Sausage',
  family: 'home',
  keywords: ['sausages', 'sausage', 'sausage link', 'sausage links', 'breakfast sausage', 'italian sausage', 'smoked sausage', 'bratwurst', 'bratwursts', 'kielbasa', 'chorizo'],
  outline: [
    { arc: [...BEND, 0.55, 215, 325], width: 0.046 },
    { arc: [...BEND, 0.29, 215, 325], width: 0.046 },
    { arc: [...LEFT, 0.13, 35, 215], width: 0.046 },
    { arc: [...RIGHT, 0.13, -35, 145], width: 0.046 },
    ...scores,
    twist(LEFT, 125),
    twist(RIGHT, 55),
  ],
  motion: { kind: 'rock', seconds: 2.8, degrees: 11 },
};
