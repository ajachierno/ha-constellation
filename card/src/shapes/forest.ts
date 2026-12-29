import type { Piece, Shape, XY } from './shape';

/** A pine `high` above its foot at `base`, reaching `half` to each side. */
function pine(x: number, base: number, high: number, half: number, part: string): Piece[] {
  const side: XY[] = [[0, 1], [0.6, 0.66], [0.3, 0.66], [0.82, 0.4], [0.42, 0.4], [1, 0.14]];
  const at = (sign: number) => side.map(([a, b]): XY => [x + sign * a * half, base + b * high]);
  return [
    { line: [...at(-1), ...at(1).reverse()], width: 0.034, part },
    { line: [[x, base + 0.14 * high], [x, base]], width: 0.042, part },
  ];
}

/** A group of pines. */
export const forest: Shape = {
  id: 'forest',
  label: 'Forest',
  family: 'travel',
  keywords: ['forest', 'forests', 'national forest', 'rainforest', 'rainforests', 'rain forest', 'amazon rainforest', 'woodland', 'woodlands', 'deforestation', 'jungle'],
  except: ['random forests'],
  outline: [
    ...pine(0.5, 0.07, 0.89, 0.17, 'middle'),
    ...pine(0.17, 0.07, 0.66, 0.14, 'sides'),
    ...pine(0.83, 0.07, 0.72, 0.14, 'sides'),
    { line: [[0.03, 0.06], [0.97, 0.06]], width: 0.042 },
  ],
  motion: [
    { kind: 'bob', part: 'middle', seconds: 3.6, x: 0.012 },
    { kind: 'bob', part: 'sides', seconds: 3.6, x: -0.012 },
  ],
};
