import { around, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const CROWN: XY = [0.5, 0.63];
/** Seven bumps round the crown, which meet edge to edge. */
const crown = Array.from({ length: 7 }, (_, i): Piece => {
  const angle = 90 + (i * 360) / 7;
  return { arc: [...around(CROWN, 0.235, angle), 0.13, angle - 78, angle + 78], width: 0.045 };
});

export const tree: Shape = {
  id: 'tree',
  label: 'Tree',
  family: 'home',
  keywords: ['tree', 'trees', 'orchard', 'oak'],
  except: ['family tree', 'tree topper'],
  outline: [
    ...crown,
    ...mirrored([[0.44, 0.29], [0.43, 0.13], [0.35, 0.04]], { width: 0.042 }),
    { line: [[0.5, 0.36], [0.5, 0.62]], width: 0.028 },
    { line: [[0.38, 0.6], [0.5, 0.46], [0.62, 0.66]], width: 0.028 },
    { line: [[0.16, 0.04], [0.84, 0.04]], width: 0.035 },
 ],
  motion: { kind: 'rock', seconds: 4.6, degrees: 4 },
};
