import type { Piece, Shape } from './shape';

const BASE = 0.08;
const bars = [0.3, 0.42, 0.56, 0.72].map((height, i): Piece => {
  const left = 0.15 + i * 0.21;
  return { line: [[left, BASE], [left, height], [left + 0.14, height], [left + 0.14, BASE]], width: 0.036, part: `bar${i + 1}` };
});

export const barChart: Shape = {
  id: 'bar-chart',
  label: 'Bar chart',
  family: 'data',
  keywords: ['bar chart', 'bar charts', 'bar graph', 'bar graphs', 'revenue', 'profits', 'quarterly earnings', 'earnings report', 'economic growth', 'gdp', 'inflation'],
  weak: ['profit', 'earnings', 'growth'],
  outline: [
    { line: [[0.05, 0.96], [0.05, 0.05], [0.97, 0.05]], width: 0.045 },
    ...bars,
    // The way things are going.
    { line: [[0.16, 0.5], [0.4, 0.62], [0.55, 0.74], [0.82, 0.93]], width: 0.036 },
    { line: [[0.68, 0.95], [0.84, 0.945], [0.82, 0.8]], width: 0.036 },
  ],
  motion: { kind: 'grow', parts: ['bar1', 'bar2', 'bar3', 'bar4'], base: BASE, seconds: 5 },
};
