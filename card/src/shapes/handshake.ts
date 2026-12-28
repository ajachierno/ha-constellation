import type { Act, Marks } from './marks';
import type { Piece, Shape, XY } from './shape';

/** Together, up and down three times, and still. */
const SHAKE: Marks = [[1.3, 0], [1.6, 0.05], [1.95, -0.05], [2.3, 0.05], [2.65, -0.05], [3, 0.04], [3.35, 0]];
const LOOP = 5;
const hand = (side: 1 | -1): Act => ({
  x: [[0, side * 0.13], [0.3, side * 0.13], [1.2, 0], [4.2, 0], [LOOP, side * 0.13]],
  y: SHAKE,
});
const piece = (part: string, width: number, line: XY[], weight = 1): Piece => ({ line, width, weight, part });

export const handshake: Shape = {
  id: 'handshake',
  label: 'Handshake',
  family: 'money',
  keywords: ['deal', 'agreed', 'approved', 'signed', 'contract'],
  weak: ['agreement'],
  except: ['a great deal', 'a good deal of', 'deal with', 'big deal', 'signed in', 'signed out', 'signed up', 'signed into'],
  outline: [
    // The left arm and hand, with its thumb on top.
    piece('left', 0.03, [[0.02, 0.66], [0.16, 0.72], [0.23, 0.42], [0.09, 0.36], [0.02, 0.66]]),
    piece('left', 0.03, [[0.18, 0.68], [0.3, 0.69], [0.42, 0.74], [0.54, 0.71], [0.6, 0.63], [0.55, 0.58], [0.44, 0.62], [0.36, 0.56]]),
    piece('left', 0.03, [[0.22, 0.43], [0.3, 0.4], [0.38, 0.31]]),
    // The right arm and hand, whose fingers close round the other.
    piece('right', 0.03, [[0.98, 0.66], [0.84, 0.72], [0.77, 0.42], [0.91, 0.36], [0.98, 0.66]]),
    piece('right', 0.03, [[0.82, 0.68], [0.7, 0.71], [0.6, 0.69]]),
    piece('right', 0.03, [[0.78, 0.43], [0.72, 0.42], [0.62, 0.51]]),
    piece('right', 0.026, [[0.72, 0.42], [0.66, 0.34], [0.6, 0.35], [0.53, 0.44]], 1.1),
    piece('right', 0.026, [[0.61, 0.35], [0.56, 0.28], [0.5, 0.29], [0.44, 0.39]], 1.1),
    piece('right', 0.026, [[0.51, 0.29], [0.46, 0.23], [0.4, 0.25], [0.35, 0.34]], 1.1),
  ],
  motion: { kind: 'acts', seconds: LOOP, acts: { left: hand(-1), right: hand(1) } },
  scene: { seconds: 3.8 },
};
