import { mirrored } from './draw';
import type { Piece, Shape } from './shape';

const rows = [0.38, 0.47, 0.56, 0.65, 0.74, 0.83].map((y): Piece => {
  const half = 0.2 * Math.sqrt(1 - ((y - 0.55) / 0.41) ** 2);
  return { arc: [0.5, y, half, 180, 360], ry: 0.03, width: 0.024 };
});

export const corn: Shape = {
  id: 'corn',
  label: 'Corn',
  family: 'home',
  keywords: ['corn', 'corn on the cob', 'sweet corn', 'sweetcorn', 'ear of corn', 'ears of corn', 'cornbread'],
  except: ['corn syrup', 'corn dog', 'corn dogs', 'candy corn'],
  outline: [
    { arc: [0.5, 0.55, 0.2, -12, 192], ry: 0.41, width: 0.042 },
    { arc: [0.5, 0.55, 0.07, -40, 220], ry: 0.41, width: 0.024 },
    ...rows,
    // The husk, peeled back on both sides.
    ...mirrored([[0.5, 0.06], [0.36, 0.09], [0.25, 0.19], [0.19, 0.34], [0.16, 0.48], [0.08, 0.6], [0.2, 0.58], [0.31, 0.5], [0.39, 0.38], [0.45, 0.22], [0.5, 0.06]], { width: 0.042 }),
    ...mirrored([[0.44, 0.12], [0.33, 0.26], [0.24, 0.47]], { width: 0.024 }),
  ],
  motion: { kind: 'sway', seconds: 3.2, degrees: 26 },
};
