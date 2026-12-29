import type { Piece, Shape, XY } from './shape';

const LEVEL = 0.62;
const water = (from: number, to: number): Piece => ({
  line: Array.from({ length: 17 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 16;
    return [x, LEVEL + 0.018 * Math.sin((i / 16) * Math.PI * 4)];
  }),
  width: 0.036,
  weight: 1.2,
});

export const iceberg: Shape = {
  id: 'iceberg',
  label: 'Iceberg',
  family: 'travel',
  keywords: ['iceberg', 'icebergs', 'glacier', 'glaciers', 'arctic', 'antarctica', 'antarctic', 'titanic', 'polar ice'],
  except: ['iceberg lettuce'],
  outline: [
    // The tip.
    { line: [[0.29, LEVEL], [0.36, 0.77], [0.43, 0.8], [0.53, 0.97], [0.62, 0.84], [0.66, 0.74], [0.73, LEVEL]], width: 0.044 },
    { line: [[0.53, 0.97], [0.5, 0.8], [0.56, 0.71], [0.53, LEVEL]], width: 0.024 },
    // The far larger part under water.
    { line: [[0.29, LEVEL], [0.17, 0.5], [0.2, 0.34], [0.32, 0.24], [0.38, 0.11], [0.5, 0.03], [0.61, 0.13], [0.72, 0.21], [0.81, 0.37], [0.84, 0.51], [0.73, LEVEL]], width: 0.044 },
    { line: [[0.36, LEVEL], [0.38, 0.44], [0.32, 0.24]], width: 0.022 },
    { line: [[0.38, 0.44], [0.56, 0.34], [0.5, 0.03]], width: 0.022 },
    { line: [[0.56, 0.34], [0.68, 0.46], [0.81, 0.37]], width: 0.022 },
    { line: [[0.68, 0.46], [0.65, LEVEL]], width: 0.022 },
    { line: [[0.29, LEVEL], [0.73, LEVEL]], width: 0.03 },
    water(0.01, 0.27),
    water(0.75, 0.99),
  ],
  motion: { kind: 'bob', seconds: 4.2, y: 0.022 },
};
