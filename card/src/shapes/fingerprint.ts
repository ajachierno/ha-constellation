import type { Piece, Shape, XY } from './shape';

const TOP = 0.56;
/** One ridge: up the left side, over the top and down the right, `radius` out, to a foot on each side. */
const ridge = (radius: number, left: number, right: number, name: number): Piece => ({
  line: [
    [0.5 - radius * 0.94, left],
    ...Array.from({ length: 19 }, (_, i): XY => {
      const turn = ((180 - i * 10) * Math.PI) / 180;
      return [0.5 + radius * Math.cos(turn), TOP + radius * 1.05 * Math.sin(turn)];
    }),
    [0.5 + radius * 0.94, right],
  ],
  width: 0.036,
  part: `ridge${name}`,
});

export const fingerprint: Shape = {
  id: 'fingerprint',
  label: 'Fingerprint',
  family: 'data',
  keywords: ['fingerprint', 'fingerprints', 'fingerprint reader', 'biometric', 'touch id', 'passkey', 'passkeys'],
  outline: [
    { line: [[0.5, 0.58], [0.5, 0.3]], width: 0.036, part: 'ridge1' },
    ridge(0.1, 0.12, 0.2, 1),
    ridge(0.2, 0.18, 0.1, 2),
    ridge(0.3, 0.26, 0.17, 3),
    ridge(0.4, 0.4, 0.32, 4),
    { line: [[0.5, 0.2], [0.49, 0.05]], width: 0.036, part: 'ridge2' },
  ],
  motion: { kind: 'signal', parts: ['ridge1', 'ridge2', 'ridge3', 'ridge4'], seconds: 2.6, low: 0.25 },
};
