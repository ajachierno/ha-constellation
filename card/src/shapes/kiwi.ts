import type { Piece, Shape, XY } from './shape';

/** A point on an oval round the middle, `out` of the way to the skin. */
const at = (out: number, degrees: number): XY => {
  const angle = (degrees * Math.PI) / 180;
  return [0.5 + 0.45 * out * Math.cos(angle), 0.5 + 0.4 * out * Math.sin(angle)];
};
const ring = Array.from({ length: 12 }, (_, i) => i * 30 + 15);
const seeds = ring.map((angle): Piece => ({ line: [at(0.42, angle), at(0.52, angle)], width: 0.036 }));
const rays = ring.map((angle): Piece => ({ line: [at(0.5, angle + 15), at(0.76, angle + 15)], width: 0.016 }));

export const kiwi: Shape = {
  id: 'kiwi',
  label: 'Kiwi',
  family: 'home',
  keywords: ['kiwi', 'kiwis', 'kiwi fruit', 'kiwifruit'],
  except: ['kiwi bird', 'kiwi birds'],
  outline: [
    { arc: [0.5, 0.5, 0.45, 0, 360], ry: 0.4, width: 0.045 },
    { arc: [0.5, 0.5, 0.385, 0, 360], ry: 0.34, width: 0.022 },
    { arc: [0.5, 0.5, 0.13, 0, 360], ry: 0.1, width: 0.032 },
    ...seeds,
    ...rays,
  ],
  motion: { kind: 'rock', seconds: 3.2, degrees: 14 },
};
