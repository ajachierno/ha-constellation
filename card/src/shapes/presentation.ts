import type { Piece, Shape } from './shape';

const bars = ([[0.28, 0.6], [0.44, 0.7], [0.6, 0.82]] as const).map(([x, top], i): Piece => ({
  line: [[x, 0.46], [x + 0.1, 0.46], [x + 0.1, top], [x, top], [x, 0.46]],
  width: 0.028,
  part: `bar${i + 1}`,
}));

/** A pull-up screen on a tripod, with a chart on the slide. */
export const presentation: Shape = {
  id: 'presentation',
  label: 'Presentation',
  family: 'data',
  keywords: ['presentation', 'presentations', 'slideshow', 'slide show', 'slide deck', 'powerpoint', 'webinar'],
  weak: ['slides'],
  outline: [
    // The case at the top and the screen.
    { line: [[0.05, 0.94], [0.95, 0.94]], width: 0.06 },
    { line: [[0.1, 0.91], [0.1, 0.36], [0.9, 0.36], [0.9, 0.91]], width: 0.042, weight: 1.2 },
    // The chart.
    { line: [[0.2, 0.84], [0.2, 0.46], [0.8, 0.46]], width: 0.026 },
    ...bars,
    // The stand.
    { line: [[0.5, 0.36], [0.5, 0.04]], width: 0.04 },
    { line: [[0.5, 0.25], [0.26, 0.04]], width: 0.036 },
    { line: [[0.5, 0.25], [0.74, 0.04]], width: 0.036 },
  ],
  motion: { kind: 'grow', parts: ['bar1', 'bar2', 'bar3'], base: 0.46, seconds: 4.5 },
};
