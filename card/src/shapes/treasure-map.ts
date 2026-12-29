import type { Piece, Shape, XY } from './shape';

/** The trail, one dash after another. */
const DASHES: readonly (readonly [XY, XY])[] = [
  [[0.2, 0.25], [0.26, 0.32]],
  [[0.31, 0.37], [0.39, 0.4]],
  [[0.46, 0.39], [0.54, 0.35]],
  [[0.61, 0.33], [0.69, 0.36]],
  [[0.74, 0.41], [0.75, 0.49]],
];

export const treasureMap: Shape = {
  id: 'treasure-map',
  label: 'Treasure map',
  family: 'travel',
  keywords: ['treasure map', 'treasure maps', 'treasure hunt', 'treasure hunts', 'treasure hunting', 'scavenger hunt', 'scavenger hunts', 'x marks the spot'],
  outline: [
    // Old paper, torn at the edges.
    {
      line: [
        [0.05, 0.86], [0.2, 0.89], [0.36, 0.86], [0.43, 0.88], [0.46, 0.78], [0.51, 0.88], [0.68, 0.86], [0.82, 0.89], [0.95, 0.86],
        [0.91, 0.74], [0.95, 0.66], [0.87, 0.6], [0.94, 0.52], [0.92, 0.36], [0.96, 0.26], [0.93, 0.12],
        [0.78, 0.1], [0.66, 0.13], [0.61, 0.2], [0.57, 0.11], [0.4, 0.13], [0.22, 0.1], [0.06, 0.13],
        [0.09, 0.27], [0.04, 0.35], [0.12, 0.42], [0.06, 0.5], [0.08, 0.66], [0.04, 0.75], [0.05, 0.86],
      ],
      width: 0.042,
    },
    ...DASHES.map((line, i): Piece => ({ line, width: 0.04, weight: 1.6, part: `step${i + 1}` })),
    { line: [[0.66, 0.58], [0.82, 0.76]], width: 0.055, weight: 1.6, part: 'cross' },
    { line: [[0.82, 0.58], [0.66, 0.76]], width: 0.055, weight: 1.6, part: 'cross' },
    // Hills on the way.
    { line: [[0.17, 0.57], [0.26, 0.72], [0.32, 0.62], [0.37, 0.69], [0.45, 0.57]], width: 0.028 },
  ],
  motion: [
    { kind: 'signal', parts: ['step1', 'step2', 'step3', 'step4', 'step5', 'cross'], seconds: 2.6, low: 0.25 },
    { kind: 'sway', seconds: 6, degrees: 16 },
  ],
};
