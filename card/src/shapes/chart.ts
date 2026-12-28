import type { Piece, Shape, XY } from './shape';

const BASE = 0.07;
/** A chart of nothing in particular: the bars go up and down, so they show no trend. */
const bars = [0.5, 0.78, 0.42, 0.9, 0.62].map((height, i) => {
  const left = 0.04 + (i + 0.15) * 0.184;
  const right = left + 0.129;
  const corners: XY[] = [[left, BASE], [left, height], [right, height], [right, BASE]];
  const part = `bar${i + 1}`;
  const pieces: Piece[] = [{ fill: corners, part }, { line: corners, width: 0.015, part }];
  return { part, pieces };
});

export const chart: Shape = {
  id: 'chart',
  label: 'Chart',
  family: 'data',
  keywords: ['analytics', 'chart', 'charts', 'graph', 'graphs'],
  outline: [...bars.flatMap(({ pieces }) => pieces), { line: [[0.02, 0.04], [0.98, 0.04]], width: 0.025 }],
  motion: { kind: 'grow', parts: bars.map(({ part }) => part), base: BASE, seconds: 5 },
};
