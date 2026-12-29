import type { Piece, Shape } from './shape';

/** Rails below, a wire above, and the arm that reaches for it. */
export const tram: Shape = {
  id: 'tram',
  label: 'Tram',
  family: 'travel',
  keywords: ['tram', 'trams', 'tram stop', 'tram line', 'tramway', 'streetcar', 'streetcars', 'light rail', 'trolley car'],
  outline: [
    { line: [[0.02, 0.95], [0.98, 0.95]], width: 0.022 },
    { line: [[0.38, 0.68], [0.6, 0.8], [0.42, 0.94]], width: 0.032, weight: 1.3, part: 'arm' },
    { line: [[0.34, 0.94], [0.5, 0.94]], width: 0.036, weight: 1.3, part: 'arm' },
    { line: [[0.02, 0.2], [0.02, 0.44], [0.08, 0.64], [0.13, 0.67], [0.87, 0.67], [0.92, 0.64], [0.98, 0.44], [0.98, 0.2], [0.02, 0.2]], width: 0.042 },
    // The joint between the two cars.
    ...[0.475, 0.525].map((x): Piece => ({ line: [[x, 0.2], [x, 0.67]], width: 0.02 })),
    { line: [[0.08, 0.42], [0.12, 0.58], [0.2, 0.58], [0.2, 0.42], [0.08, 0.42]], width: 0.022 },
    { line: [[0.92, 0.42], [0.88, 0.58], [0.8, 0.58], [0.8, 0.42], [0.92, 0.42]], width: 0.022 },
    ...[0.26, 0.6].map((x): Piece => ({ line: [[x, 0.2], [x, 0.58], [x + 0.14, 0.58], [x + 0.14, 0.2]], width: 0.022 })),
    ...[0.33, 0.67].map((x): Piece => ({ line: [[x, 0.2], [x, 0.58]], width: 0.016 })),
    ...[0.14, 0.22, 0.78, 0.86].map((x): Piece => ({ arc: [x, 0.145, 0.032, 0, 360], width: 0.024 })),
    { line: [[0.02, 0.08], [0.98, 0.08]], width: 0.034 },
  ],
  motion: [
    { kind: 'sway', seconds: 4, degrees: 14 },
    { kind: 'flash', seconds: 3, low: 0.75 },
  ],
};
