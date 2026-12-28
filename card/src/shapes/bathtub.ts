import type { Piece, Shape } from './shape';

const bubbles = ([[0.3, 0.62, 0.05], [0.44, 0.7, 0.065], [0.58, 0.62, 0.045]] as const).map(
  ([x, y, radius], i): Piece => ({ arc: [x, y, radius, 0, 360], width: 0.022, weight: 1.3, part: `bubble${i + 1}` }),
);

export const bathtub: Shape = {
  id: 'bathtub',
  label: 'Bathtub',
  family: 'home',
  keywords: ['bathtub', 'bathtubs', 'bath', 'baths', 'bubble bath', 'bath time', 'the tub'],
  except: ['bird bath', 'bath towel', 'bath towels', 'bath mat'],
  outline: [
    { line: [[0.03, 0.5], [0.97, 0.5]], width: 0.055 },
    { line: [[0.08, 0.5], [0.1, 0.36], [0.15, 0.26], [0.23, 0.2], [0.32, 0.18], [0.68, 0.18], [0.77, 0.2], [0.85, 0.26], [0.9, 0.36], [0.92, 0.5]], width: 0.05 },
    // The feet.
    { line: [[0.25, 0.18], [0.2, 0.07]], width: 0.05 },
    { line: [[0.75, 0.18], [0.8, 0.07]], width: 0.05 },
    // The tap, bent over the end.
    { line: [[0.88, 0.5], [0.88, 0.8]], width: 0.045 },
    { arc: [0.79, 0.8, 0.09, 0, 180], width: 0.045 },
    { line: [[0.7, 0.8], [0.7, 0.74]], width: 0.045 },
    ...bubbles,
  ],
  motion: { kind: 'fall', parts: ['bubble1', 'bubble3', 'bubble2'], seconds: 3.2, distance: -0.14 },
};
