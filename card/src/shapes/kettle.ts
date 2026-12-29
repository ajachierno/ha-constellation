import type { Piece, Shape, XY } from './shape';

const steam = [0.06, 0.16].map((x, i): Piece => ({
  line: Array.from({ length: 13 }, (_, k): XY => [x + 0.022 * Math.sin((k / 12) * Math.PI * 2), 0.68 + (k / 12) * 0.18]),
  width: 0.026,
  part: `steam${i + 1}`,
}));

export const kettle: Shape = {
  id: 'kettle',
  label: 'Kettle',
  family: 'home',
  keywords: ['kettle', 'the kettle', 'a kettle', 'your kettle', 'kettles', 'electric kettle', 'tea kettle', 'boil water', 'boiling water', 'boil the water'],
  outline: [
    // The body, broad at the foot.
    { line: [[0.45, 0.53], [0.36, 0.46], [0.29, 0.34], [0.25, 0.2], [0.25, 0.12], [0.29, 0.08], [0.91, 0.08], [0.95, 0.12], [0.95, 0.2], [0.91, 0.34], [0.84, 0.46], [0.75, 0.53], [0.45, 0.53]], width: 0.045 },
    { arc: [0.6, 0.53, 0.12, 0, 180], ry: 0.07, width: 0.034 },
    { arc: [0.6, 0.635, 0.03, 0, 360], width: 0.03 },
    // The handle arches over it.
    { line: [[0.36, 0.46], [0.36, 0.76], [0.39, 0.85], [0.46, 0.9], [0.74, 0.9], [0.81, 0.85], [0.84, 0.76], [0.84, 0.46]], width: 0.042 },
    { line: [[0.27, 0.25], [0.19, 0.33], [0.07, 0.52], [0.16, 0.58], [0.25, 0.45], [0.34, 0.42]], width: 0.04 },
    { line: [[0.25, 0.19], [0.95, 0.19]], width: 0.026 },
    ...steam,
  ],
  motion: { kind: 'fall', parts: ['steam1', 'steam2'], seconds: 2.6, distance: -0.06 },
};
