import { mirrored, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The top of a leaf, which sweeps up to the middle. */
const top = (x: number): number => 0.58 + 0.26 * Math.sin((((x - 0.2) / 0.27) * Math.PI) / 2);
const sweep = Array.from({ length: 10 }, (_, i): XY => [0.2 + i * 0.03, top(0.2 + i * 0.03)]);

export const gate: Shape = {
  id: 'gate',
  label: 'Gate',
  family: 'home',
  keywords: ['front gate', 'back gate', 'side gate', 'garden gate', 'driveway gate', 'gate is open', 'gate is closed', 'gate opened', 'the gate'],
  weak: ['gate', 'gates'],
  outline: [
    ...mirrored(rounded(0.03, 0.06, 0.14, 0.76, 0.01), { width: 0.035 }),
    { arc: [0.085, 0.83, 0.05, 0, 360], width: 0.03 },
    { arc: [0.915, 0.83, 0.05, 0, 360], width: 0.03 },
    ...mirrored([[0.2, 0.12], [0.2, 0.58], ...sweep, [0.47, 0.12], [0.2, 0.12]], { width: 0.035 }),
    ...[0.29, 0.38].flatMap((x): Piece[] => mirrored([[x, 0.12], [x, top(x)]], { width: 0.025 })),
    ...mirrored([[0.2, 0.36], [0.47, 0.36]], { width: 0.025 }),
    // The hinges.
    ...[0.2, 0.5].flatMap((y): Piece[] => mirrored([[0.14, y], [0.2, y]], { width: 0.03 })),
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 36 },
};
