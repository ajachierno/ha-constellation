import type { Piece, Shape, XY } from './shape';

const wisps = [0.36, 0.5, 0.64].map((x, i): Piece => ({
  line: Array.from({ length: 9 }, (_, k): XY => [x + 0.022 * Math.sin((k / 8) * Math.PI * 2), 0.85 + k * 0.0165]),
  width: 0.024,
  part: `wisp${i + 1}`,
}));

export const grill: Shape = {
  id: 'grill',
  label: 'Grill',
  family: 'home',
  keywords: ['grill', 'grills', 'grilling', 'barbecue', 'barbecues', 'bbq', 'cookout', 'charcoal'],
  outline: [
    // The lid, with its handle.
    { arc: [0.5, 0.52, 0.36, 0, 180], ry: 0.22, width: 0.045 },
    { line: [[0.44, 0.74], [0.44, 0.785], [0.56, 0.785], [0.56, 0.74]], width: 0.028 },
    { line: [[0.09, 0.51], [0.91, 0.51]], width: 0.04 },
    // The bowl.
    { arc: [0.5, 0.5, 0.36, 180, 360], ry: 0.25, width: 0.045 },
    { line: [[0.33, 0.27], [0.18, 0.04]], width: 0.04 },
    { line: [[0.67, 0.27], [0.79, 0.09]], width: 0.04 },
    { line: [[0.255, 0.155], [0.745, 0.155]], width: 0.025 },
    { arc: [0.79, 0.09, 0.065, 0, 360], width: 0.035 },
    ...wisps,
  ],
  motion: { kind: 'fall', parts: ['wisp1', 'wisp3', 'wisp2'], seconds: 3, distance: -0.08 },
};
