import { disc, mirrored } from './draw';
import type { Piece, Shape, XY } from './shape';

const TIP = (-14 * Math.PI) / 180;
/** A point `across` the dish and `up` from the bottom of its bowl, tipped a little to the right. */
const at = (across: number, up: number): XY => [
  0.48 + across * Math.cos(TIP) - up * Math.sin(TIP),
  0.42 + across * Math.sin(TIP) + up * Math.cos(TIP),
];
const RIM = 0.44;
const HIGH = 0.22;
const bowl = Array.from({ length: 25 }, (_, i): XY => {
  const across = -RIM + (i / 24) * 2 * RIM;
  return at(across, HIGH * (across / RIM) ** 2);
});
const rim = Array.from({ length: 61 }, (_, i): XY => {
  const a = (i * 6 * Math.PI) / 180;
  return at(RIM * Math.cos(a), HIGH + 0.075 * Math.sin(a));
});
const FEED = at(0, 0.48);
const strut = (across: number, up: number): Piece => ({ line: [at(across, up), FEED], width: 0.022 });

export const radioTelescope: Shape = {
  id: 'radio-telescope',
  label: 'Radio telescope',
  family: 'data',
  keywords: ['radio telescope', 'radio telescopes', 'radio astronomy', 'deep space network', 'signals from space', 'extraterrestrial', 'extraterrestrials', 'arecibo'],
  outline: [
    { line: bowl, width: 0.046 },
    { line: rim, width: 0.036 },
    strut(-0.3, 0.27),
    strut(0.3, 0.27),
    strut(0, 0.145),
    { fill: disc(...FEED, 0.042), weight: 2, part: 'feed' },
    // The frame it stands on, braced corner to corner.
    ...mirrored([[0.42, 0.4], [0.2, 0.05]], { width: 0.038 }),
    { line: [[0.325, 0.25], [0.675, 0.25]], width: 0.026 },
    ...mirrored([[0.325, 0.25], [0.8, 0.05]], { width: 0.022 }),
    ...mirrored([[0.405, 0.38], [0.675, 0.25]], { width: 0.022 }),
    { line: [[0.1, 0.05], [0.9, 0.05]], width: 0.044 },
  ],
  motion: [
    { kind: 'sway', seconds: 7, degrees: 24 },
    { kind: 'pulse', seconds: 1.8, amount: 0.25, part: 'feed', centre: FEED },
  ],
};
