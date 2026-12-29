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

export const hearingAid: Shape = {
  id: 'hearing-aid',
  label: 'Hearing aid',
  family: 'data',
  keywords: ['hearing aid', 'hearing aids', 'hearing loss', 'hearing test', 'hard of hearing', 'audiologist', 'cochlear implant', 'hearing impaired'],
  outline: [
    // The part worn behind the ear.
    {
      line: curve([
        [0.52, 0.95], [0.68, 0.91], [0.79, 0.76], [0.81, 0.56], [0.76, 0.36], [0.65, 0.24], [0.55, 0.27], [0.54, 0.38],
        [0.6, 0.5], [0.61, 0.64], [0.56, 0.77], [0.47, 0.83], [0.46, 0.91], [0.52, 0.95],
      ]),
      width: 0.045,
    },
    { line: [[0.7, 0.68], [0.71, 0.55]], width: 0.05 },
    { arc: [0.67, 0.38, 0.035, 0, 360], width: 0.024 },
    // The tube over the top and down to the bud.
    { line: curve([[0.46, 0.89], [0.32, 0.87], [0.22, 0.75], [0.2, 0.6], [0.26, 0.47]]), width: 0.034 },
    { line: curve([[0.2, 0.44], [0.32, 0.5], [0.4, 0.42], [0.38, 0.31], [0.27, 0.27], [0.18, 0.33], [0.2, 0.44]]), width: 0.042 },
    // The sound it brings.
    { arc: [0.28, 0.38, 0.2, 200, 262], width: 0.03, part: 'near' },
    { arc: [0.28, 0.38, 0.29, 200, 262], width: 0.03, part: 'far' },
  ],
  motion: { kind: 'signal', parts: ['near', 'far'], seconds: 2, low: 0.2 },
};
