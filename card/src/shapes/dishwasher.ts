import type { Piece, Shape } from './shape';

const plates = [0.29, 0.5, 0.71].flatMap((x): Piece[] => [
  { arc: [x, 0.38, 0.085, 0, 360], width: 0.03 },
  { arc: [x, 0.38, 0.04, 0, 360], width: 0.02 },
]);
/** Cups, upside down on the upper rack. */
const cups = [0.29, 0.5, 0.71].map((x): Piece => ({ line: [[x - 0.07, 0.65], [x - 0.05, 0.78], [x + 0.05, 0.78], [x + 0.07, 0.65]], width: 0.03 }));
const spray = [0.29, 0.395, 0.5, 0.605, 0.71].map((x, i): Piece => ({
  line: [[x, 0.56], [x, 0.51]], width: 0.026, weight: 1.4, part: `spray${i + 1}`,
}));

export const dishwasher: Shape = {
  id: 'dishwasher',
  label: 'Dishwasher',
  family: 'home',
  keywords: ['dishwasher', 'dishwashers', 'dishes', 'dirty dishes', 'clean dishes', 'rinse cycle'],
  except: ['side dishes', 'satellite dishes'],
  // Open, with the door down towards you.
  outline: [
    { line: [[0.12, 0.2], [0.12, 0.95], [0.88, 0.95], [0.88, 0.2]], width: 0.045 },
    { line: [[0.12, 0.86], [0.88, 0.86]], width: 0.03 },
    { line: [[0.12, 0.2], [0.88, 0.2], [0.97, 0.05], [0.03, 0.05], [0.12, 0.2]], width: 0.045 },
    { line: [[0.18, 0.62], [0.82, 0.62]], width: 0.028 },
    { line: [[0.18, 0.27], [0.82, 0.27]], width: 0.028 },
    ...plates,
    ...cups,
    ...spray,
  ],
  motion: { kind: 'fall', parts: ['spray2', 'spray5', 'spray1', 'spray4', 'spray3'], seconds: 1.8, distance: 0.05 },
};
