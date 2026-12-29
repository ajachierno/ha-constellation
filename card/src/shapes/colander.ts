import type { Piece, Shape } from './shape';

const holes = [[0.29, 0.51], [0.43, 0.51], [0.57, 0.51], [0.71, 0.51], [0.36, 0.4], [0.5, 0.4], [0.64, 0.4], [0.43, 0.3], [0.57, 0.3]].map(([x, y]): Piece => ({
  arc: [x!, y!, 0.018, 0, 360],
  width: 0.022,
}));
const drips = [0.36, 0.5, 0.64].map((x, i): Piece => ({ line: [[x, 0.14], [x, 0.07]], width: 0.028, weight: 1.3, part: `drip${i + 1}` }));

export const colander: Shape = {
  id: 'colander',
  label: 'Colander',
  family: 'home',
  keywords: ['colander', 'colanders', 'strainer', 'strainers', 'drain the pasta', 'drain the water', 'pasta', 'macaroni', 'al dente'],
  outline: [
    { line: [[0.1, 0.64], [0.9, 0.64]], width: 0.046 },
    { arc: [0.5, 0.64, 0.37, 180, 360], ry: 0.43, width: 0.046 },
    // The two handles.
    { line: [[0.12, 0.64], [0.03, 0.66], [0.02, 0.74], [0.07, 0.79], [0.16, 0.76], [0.2, 0.64]], width: 0.036 },
    { line: [[0.88, 0.64], [0.97, 0.66], [0.98, 0.74], [0.93, 0.79], [0.84, 0.76], [0.8, 0.64]], width: 0.036 },
    ...holes,
    ...drips,
  ],
  motion: { kind: 'fall', parts: ['drip1', 'drip3', 'drip2'], seconds: 2, distance: 0.06 },
};
