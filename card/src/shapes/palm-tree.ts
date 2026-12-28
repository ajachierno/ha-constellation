import type { Piece, Shape, XY } from './shape';

const CROWN: XY = [0.54, 0.68];
const curve = (a: XY, b: XY, c: XY): XY[] =>
  Array.from({ length: 13 }, (_, i): XY => {
    const [t, u] = [i / 12, 1 - i / 12];
    const mix = (k: 0 | 1) => u * u * a[k] + 2 * u * t * b[k] + t * t * c[k];
    return [mix(0), mix(1)];
  });
/** A frond that arches over `high` and droops to its tip, and comes back along `low`. */
const frond = (high: XY, tip: XY, low: XY): Piece => ({
  line: [...curve(CROWN, high, tip), ...curve(tip, low, CROWN).slice(1)],
  width: 0.036,
});

export const palmTree: Shape = {
  id: 'palm-tree',
  label: 'Palm tree',
  family: 'travel',
  keywords: ['palm tree', 'palm trees', 'tropical', 'hawaii', 'vacation', 'coconut', 'coconuts'],
  weak: ['palm', 'island'],
  except: ['kitchen island', 'island lights', 'island light'],
  outline: [
    frond([0.3, 0.92], [0.05, 0.6], [0.3, 0.74]),
    frond([0.42, 1.08], [0.18, 0.9], [0.42, 0.86]),
    frond([0.66, 1.1], [0.88, 0.9], [0.66, 0.84]),
    frond([0.8, 0.92], [0.98, 0.56], [0.78, 0.74]),
    frond([0.38, 0.68], [0.27, 0.4], [0.46, 0.52]),
    frond([0.74, 0.68], [0.78, 0.38], [0.64, 0.52]),
    // The trunk, which leans.
    { line: curve([0.51, 0.62], [0.5, 0.3], [0.36, 0.06]), width: 0.036 },
    { line: curve([0.58, 0.62], [0.6, 0.3], [0.5, 0.06]), width: 0.036 },
    // The sand.
    { arc: [0.45, 0.04, 0.38, 0, 180], ry: 0.07, width: 0.036 },
  ],
  motion: { kind: 'rock', seconds: 4.4, degrees: 6 },
};
