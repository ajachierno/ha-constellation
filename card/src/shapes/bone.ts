import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const TILT = 35;
/** Along and across the bone, from its middle. */
const placed = (along: number, across: number): XY =>
  around(around([0.5, 0.5], along, TILT), across, TILT + 90);
/** Middle of each knob and the part of its circle that shows. */
const KNOBS = [[-0.36, 0.1, -11, 228], [-0.36, -0.1, 132, 371], [0.36, 0.1, -48, 191], [0.36, -0.1, 169, 408]] as const;

export const bone: Shape = {
  id: 'bone',
  label: 'Bone',
  family: 'home',
  keywords: ['bone', 'bones', 'dog bone', 'dog treat', 'dog treats'],
  except: ['bone dry'],
  outline: [
    ...KNOBS.map(([x, y, from, to]): Piece => ({ arc: [...placed(x, y), 0.135, from + TILT, to + TILT], width: 0.045 })),
    { line: [placed(-0.23, 0.075), placed(0.23, 0.075)], width: 0.045 },
    { line: [placed(-0.23, -0.075), placed(0.23, -0.075)], width: 0.045 },
  ],
  motion: { kind: 'rock', seconds: 2.6, degrees: 14 },
};
