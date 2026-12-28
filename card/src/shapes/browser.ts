import { disc, rounded } from './draw';
import type { Act } from './marks';
import type { Piece, Shape, XY } from './shape';

const LOOP = 4;
/** The page, a line at a time, each drawn from its left end. */
const LINES = ([[0.46, 0.9], [0.34, 0.78], [0.22, 0.6]] as const).map(([y, to], i) => {
  const from = 0.2 + i * 0.35;
  const act: Act = { wide: [[from, 0.08], [from + 0.9, 1], [3, 1], [3.9, 0.08]], pivot: [0.1, y] };
  return { part: `line${i + 1}`, line: [[0.1, y], [to, y]] as const, act };
});
const tab = (x: number): XY[] => [[x, 0.76], [x + 0.03, 0.86], [x + 0.21, 0.86], [x + 0.24, 0.76]];

export const browser: Shape = {
  id: 'browser',
  label: 'Browser',
  family: 'tools',
  keywords: ['browser', 'website', 'web page'],
  // Not "the page": a page is as often one of a document.
  weak: ['tab', 'tabs', 'the site'],
  outline: [
    { line: rounded(0.02, 0.07, 0.98, 0.93, 0.05), width: 0.035 },
    { line: [[0.03, 0.75], [0.97, 0.75]], width: 0.022 },
    { line: tab(0.08), width: 0.028 },
    { line: tab(0.35), width: 0.028 },
    // The address bar, with a button before it.
    { fill: disc(0.115, 0.625, 0.032), weight: 2 },
    { line: rounded(0.19, 0.575, 0.91, 0.675, 0.045), width: 0.022 },
    ...LINES.map(({ part, line }): Piece => ({ line, width: 0.042, weight: 1.3, part })),
  ],
  motion: { kind: 'acts', seconds: LOOP, acts: Object.fromEntries(LINES.map(({ part, act }) => [part, act])) },
};
