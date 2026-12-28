import type { Piece, Shape, XY } from './shape';

/** The way there, as a row of dashes. */
const WAY: readonly (readonly [XY, XY])[] = [
  [[0.13, 0.36], [0.18, 0.44]],
  [[0.23, 0.5], [0.3, 0.52]],
  [[0.37, 0.5], [0.43, 0.45]],
  [[0.49, 0.41], [0.56, 0.4]],
  [[0.62, 0.43], [0.67, 0.49]],
];
const dashes = WAY.map((line, i): Piece & { part: string } => ({ line, width: 0.036, weight: 1.5, part: `dash${i + 1}` }));

export const map: Shape = {
  id: 'map',
  label: 'Folded map',
  family: 'travel',
  keywords: ['maps', 'road map', 'directions', 'route', 'routes', 'navigation', 'navigate', 'detour'],
  except: ['in both directions', 'follow the directions', 'package directions'],
  outline: [
    { line: [[0.03, 0.75], [0.34, 0.87], [0.66, 0.75], [0.97, 0.87], [0.97, 0.25], [0.66, 0.13], [0.34, 0.25], [0.03, 0.13], [0.03, 0.75]], width: 0.042 },
    { line: [[0.34, 0.87], [0.34, 0.25]], width: 0.024 },
    { line: [[0.66, 0.75], [0.66, 0.13]], width: 0.024 },
    ...dashes,
    { line: [[0.75, 0.52], [0.87, 0.68]], width: 0.042, weight: 1.5, part: 'cross' },
    { line: [[0.75, 0.68], [0.87, 0.52]], width: 0.042, weight: 1.5, part: 'cross' },
  ],
  motion: { kind: 'signal', parts: [...dashes.map(({ part }) => part), 'cross'], seconds: 3.6, low: 0.2 },
};
