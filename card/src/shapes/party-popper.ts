import { disc } from './draw';
import type { Shape, XY } from './shape';

const TIP: XY = [0.05, 0.05];
const HALF = Math.SQRT1_2;
/** A place on the cone: `out` from the tip towards the upper right, and `side` across it. */
const at = (out: number, side: number): XY => [TIP[0] + (out + side) * HALF, TIP[1] + (out - side) * HALF];
const MOUTH = 0.56;
const mouth = Array.from({ length: 33 }, (_, i) =>
  at(MOUTH + 0.065 * Math.cos((i * Math.PI) / 16), 0.215 * Math.sin((i * Math.PI) / 16)));

export const partyPopper: Shape = {
  id: 'party-popper',
  label: 'Party popper',
  family: 'good news',
  keywords: ['party', 'parties', 'party popper', 'confetti', 'hooray', 'woohoo', 'party time'],
  except: ['third party', 'third parties', 'first party', 'party of', 'political party'],
  outline: [
    { line: [at(MOUTH, -0.215), TIP, at(MOUTH, 0.215)], width: 0.045, weight: 1.2 },
    { line: mouth, width: 0.036 },
    // Stripes round the cone.
    { line: [at(0.2, -0.077), at(0.225, 0), at(0.2, 0.077)], width: 0.026 },
    { line: [at(0.37, -0.142), at(0.41, 0), at(0.37, 0.142)], width: 0.026 },
    // Streamers.
    { line: [[0.4, 0.62], [0.47, 0.69], [0.4, 0.77], [0.47, 0.85], [0.41, 0.94]], width: 0.03, part: 'streamers' },
    { line: [[0.62, 0.4], [0.69, 0.47], [0.77, 0.4], [0.85, 0.47], [0.94, 0.41]], width: 0.03, part: 'streamers' },
    { line: [[0.56, 0.56], [0.66, 0.6], [0.67, 0.7], [0.77, 0.73], [0.79, 0.83], [0.89, 0.86]], width: 0.03, part: 'streamers' },
    // Confetti.
    { fill: disc(0.6, 0.86, 0.034), weight: 2, part: 'bits1' },
    { fill: disc(0.9, 0.62, 0.034), weight: 2, part: 'bits1' },
    { fill: disc(0.25, 0.74, 0.034), weight: 2, part: 'bits2' },
    { fill: disc(0.75, 0.24, 0.034), weight: 2, part: 'bits2' },
    { line: [[0.71, 0.93], [0.77, 0.97]], width: 0.034, weight: 1.6, part: 'bits2' },
    { line: [[0.22, 0.89], [0.28, 0.93]], width: 0.034, weight: 1.6, part: 'bits1' },
    { line: [[0.91, 0.2], [0.94, 0.27]], width: 0.034, weight: 1.6, part: 'bits1' },
  ],
  motion: [
    { kind: 'signal', parts: ['streamers', 'bits1', 'bits2'], seconds: 1.8, low: 0.25 },
    { kind: 'rock', seconds: 1.8, degrees: 5 },
  ],
};
