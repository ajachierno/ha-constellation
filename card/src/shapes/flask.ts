import type { Piece, Shape } from './shape';

const bubbles = ([[0.42, 0.2, 0.035], [0.6, 0.24, 0.045], [0.5, 0.33, 0.03]] as const).map(
  ([x, y, radius], i): Piece => ({ arc: [x, y, radius, 0, 360], width: 0.024, weight: 1.5, part: `bubble${i + 1}` }),
);

export const flask: Shape = {
  id: 'flask',
  label: 'Flask',
  family: 'data',
  keywords: ['chemistry', 'chemical', 'chemicals', 'science', 'experiment', 'experiments', 'laboratory', 'beaker'],
  outline: [
    { line: [[0.32, 0.95], [0.68, 0.95]], width: 0.05 },
    {
      line: [[0.39, 0.95], [0.39, 0.62], [0.12, 0.15], [0.12, 0.09], [0.18, 0.05], [0.82, 0.05], [0.88, 0.09], [0.88, 0.15], [0.61, 0.62], [0.61, 0.95]],
      width: 0.045,
    },
    // The top of the liquid.
    { line: [[0.27, 0.41], [0.37, 0.44], [0.5, 0.41], [0.63, 0.38], [0.73, 0.41]], width: 0.032 },
    ...bubbles,
  ],
  motion: { kind: 'fall', parts: ['bubble1', 'bubble3', 'bubble2'], seconds: 2.6, distance: -0.12 },
};
