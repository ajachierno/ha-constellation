import type { Piece, Shape } from './shape';

const pane = (x: number, y: number, part: string): Piece => ({
  line: [[x, y], [x, y + 0.05]],
  width: 0.045,
  weight: 1.4,
  part,
});

export const skyscraper: Shape = {
  id: 'skyscraper',
  label: 'Skyscraper',
  family: 'travel',
  keywords: ['skyscraper', 'skyscrapers', 'high rise', 'high rises', 'downtown', 'skyline', 'tall building', 'tall buildings', 'tallest building', 'city lights'],
  outline: [
    // The tower, which steps in twice, and its mast.
    { line: [[0.34, 0.04], [0.34, 0.66], [0.4, 0.66], [0.4, 0.79], [0.46, 0.79], [0.46, 0.86], [0.54, 0.86], [0.54, 0.79], [0.6, 0.79], [0.6, 0.66], [0.66, 0.66], [0.66, 0.04]], width: 0.038 },
    { line: [[0.5, 0.86], [0.5, 0.99]], width: 0.028, weight: 1.2 },
    // A lower neighbour to each side.
    { line: [[0.09, 0.04], [0.09, 0.4], [0.34, 0.4]], width: 0.034 },
    { line: [[0.66, 0.5], [0.91, 0.5], [0.91, 0.04]], width: 0.034 },
    { line: [[0.03, 0.04], [0.97, 0.04]], width: 0.042 },
    ...[0.14, 0.27, 0.4, 0.53].flatMap((y, i) => [pane(0.44, y, i % 2 ? 'one' : 'two'), pane(0.56, y, i % 2 ? 'two' : 'three')]),
    pane(0.5, 0.68, 'one'),
    ...[0.14, 0.27].flatMap((y, i) => [pane(0.17, y, i ? 'three' : 'one'), pane(0.26, y, i ? 'two' : 'three')]),
    ...[0.14, 0.27, 0.38].flatMap((y, i) => [pane(0.745, y, i % 2 ? 'one' : 'two'), pane(0.83, y, i % 2 ? 'two' : 'three')]),
  ],
  // The windows light up by turns.
  motion: { kind: 'signal', parts: ['one', 'two', 'three'], seconds: 4.2, low: 0.3 },
};
