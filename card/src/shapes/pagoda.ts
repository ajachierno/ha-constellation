import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

/** A roof with turned-up corners: its eaves at `y`, `half` wide to each side, and `neck` where the next floor stands. */
const roof = (y: number, half: number, neck: number): Piece => ({
  line: [
    [0.5 - half, y + 0.06], [0.5 - half + 0.07, y], [0.5 + half - 0.07, y], [0.5 + half, y + 0.06],
    [0.5 + neck + 0.06, y + 0.09], [0.5 + neck, y + 0.15], [0.5 - neck, y + 0.15], [0.5 - neck - 0.06, y + 0.09], [0.5 - half, y + 0.06],
  ],
  width: 0.036,
});

export const pagoda: Shape = {
  id: 'pagoda',
  label: 'Pagoda',
  family: 'travel',
  keywords: ['pagoda', 'pagodas', 'japanese temple', 'buddhist temple', 'japan', 'kyoto', 'tokyo'],
  outline: [
    { line: [[0.12, 0.04], [0.88, 0.04]], width: 0.042 },
    ...mirrored([[0.22, 0.04], [0.22, 0.24]], { width: 0.036 }),
    roof(0.24, 0.46, 0.19),
    ...mirrored([[0.31, 0.39], [0.31, 0.48]], { width: 0.034 }),
    roof(0.48, 0.37, 0.12),
    ...mirrored([[0.38, 0.63], [0.38, 0.7]], { width: 0.032 }),
    roof(0.7, 0.28, 0.02),
    { line: [[0.5, 0.85], [0.5, 0.98]], width: 0.032, weight: 1.2 },
    { line: [[0.42, 0.04], [0.42, 0.17], [0.58, 0.17], [0.58, 0.04]], width: 0.03 },
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 22 },
};
