import type { Piece, Shape, XY } from './shape';

/** A fern of ice from a corner of the window towards the middle, `right` and `up` being 1 or -1. */
function fern([x, y]: XY, right: number, up: number, part: string): Piece[] {
  const at = (a: number, b: number): XY => [x + right * a, y + up * b];
  return [
    { line: [at(0, 0), at(0.31, 0.31)], width: 0.026, part },
    ...([0.08, 0.16, 0.24] as const).map((d, i): Piece => {
      const twig = [0.15, 0.12, 0.08][i]!;
      return { line: [at(d, d + twig), at(d, d), at(d + twig, d)], width: 0.02, part };
    }),
  ];
}

/** Ice crystals on a window pane. */
export const frost: Shape = {
  id: 'frost',
  label: 'Frost',
  family: 'weather',
  keywords: ['frost', 'frosty', 'frosts', 'frost warning', 'frost advisory', 'freeze warning', 'hard freeze', 'black ice'],
  except: ['frost the cake', 'frost the cupcakes', 'robert frost', 'frost free', 'jack frost'],
  outline: [
    { line: [[0.05, 0.05], [0.95, 0.05], [0.95, 0.95], [0.05, 0.95], [0.05, 0.05]], width: 0.05 },
    { line: [[0.5, 0.05], [0.5, 0.95]], width: 0.034 },
    { line: [[0.05, 0.5], [0.95, 0.5]], width: 0.034 },
    ...fern([0.1, 0.1], 1, 1, 'ice1'),
    ...fern([0.9, 0.1], -1, 1, 'ice2'),
    ...fern([0.9, 0.9], -1, -1, 'ice1'),
    ...fern([0.1, 0.9], 1, -1, 'ice2'),
  ],
  motion: { kind: 'signal', parts: ['ice1', 'ice2'], seconds: 4, low: 0.4 },
};
