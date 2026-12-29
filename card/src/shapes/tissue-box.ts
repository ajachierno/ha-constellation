import type { Shape, XY } from './shape';

/** A smooth line through every point. */
const curve = (points: readonly XY[]): XY[] =>
  points.slice(1).flatMap((p2, i) => {
    const p1 = points[i]!;
    const [p0, p3] = [points[i - 1] ?? p1, points[i + 2] ?? p2];
    const mix = (k: 0 | 1, t: number) =>
      0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t ** 2 + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3);
    return (i ? [0.25, 0.5, 0.75, 1] : [0, 0.25, 0.5, 0.75, 1]).map((t): XY => [mix(0, t), mix(1, t)]);
  });

export const tissueBox: Shape = {
  id: 'tissue-box',
  label: 'Tissue box',
  family: 'home',
  keywords: ['tissue', 'tissues', 'box of tissues', 'tissue box', 'runny nose', 'stuffy nose', 'blow your nose', 'sneeze', 'sneezing', 'sneezes', 'allergies', 'allergy', 'the sniffles', 'common cold'],
  except: ['tissue paper', 'muscle tissue', 'scar tissue'],
  outline: [
    // The front and the top of the box.
    { line: [[0.05, 0.42], [0.05, 0.05], [0.95, 0.05], [0.95, 0.42], [0.05, 0.42]], width: 0.046 },
    { line: [[0.05, 0.42], [0.2, 0.6], [0.8, 0.6], [0.95, 0.42]], width: 0.046 },
    // The slot.
    { arc: [0.5, 0.51, 0.21, 0, 360], ry: 0.045, width: 0.028 },
    // The tissue standing out of it.
    {
      line: [
        ...curve([[0.35, 0.52], [0.33, 0.64], [0.24, 0.8]]),
        ...curve([[0.34, 0.83], [0.41, 0.95]]),
        ...curve([[0.52, 0.86], [0.62, 0.86], [0.75, 0.9]]),
        ...curve([[0.72, 0.76], [0.67, 0.64], [0.65, 0.52]]),
      ],
      width: 0.038,
      part: 'tissue',
    },
    { line: [[0.45, 0.52], [0.42, 0.66], [0.44, 0.8]], width: 0.022, part: 'tissue' },
    { line: [[0.55, 0.52], [0.57, 0.64], [0.55, 0.74]], width: 0.022, part: 'tissue' },
    // A pattern on the front.
    { line: [[0.05, 0.2], [0.2, 0.28], [0.35, 0.2], [0.5, 0.28], [0.65, 0.2], [0.8, 0.28], [0.95, 0.2]], width: 0.026 },
  ],
  motion: { kind: 'bob', part: 'tissue', seconds: 2.4, y: 0.03 },
};
