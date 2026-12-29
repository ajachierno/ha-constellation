import type { Piece, Shape } from './shape';

const grains = ([[0.3, 0.6, 1], [0.42, 0.7, -1], [0.44, 0.56, 1], [0.56, 0.64, 1], [0.59, 0.77, -1], [0.68, 0.57, -1], [0.41, 0.8, 1], [0.73, 0.68, 1]] as const).map(
  ([x, y, lean]): Piece => ({ line: [[x - 0.022, y - 0.014 * lean], [x + 0.022, y + 0.014 * lean]], width: 0.03 }),
);
// The heap, in small bumps.
const heap = Array.from({ length: 9 }, (_, i): Piece => {
  const angle = ((10 + i * 20) * Math.PI) / 180;
  return { arc: [0.5 + 0.33 * Math.cos(angle), 0.5 + 0.38 * Math.sin(angle), 0.066, 10 + i * 20 - 92, 10 + i * 20 + 92], width: 0.034 };
});

export const riceBowl: Shape = {
  id: 'rice-bowl',
  label: 'Rice bowl',
  family: 'home',
  keywords: ['rice', 'bowl of rice', 'rice bowl', 'fried rice', 'brown rice', 'white rice', 'rice cooker', 'risotto'],
  except: ['rice university', 'jerry rice', 'condoleezza rice'],
  outline: [
    { line: [[0.05, 0.46], [0.95, 0.46]], width: 0.045 },
    { arc: [0.5, 0.46, 0.42, 180, 360], ry: 0.34, width: 0.045 },
    { line: [[0.34, 0.13], [0.36, 0.05], [0.64, 0.05], [0.66, 0.13]], width: 0.04 },
    { arc: [0.5, 0.36, 0.39, 180, 360], ry: 0.12, width: 0.026 },
    ...heap,
    ...grains,
  ],
  motion: { kind: 'bob', seconds: 3, y: 0.03 },
};
