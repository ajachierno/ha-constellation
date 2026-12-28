import type { Piece, Shape } from './shape';

const posts = [0.12, 0.31, 0.5, 0.69, 0.88];

export const fence: Shape = {
  id: 'fence',
  label: 'Fence',
  family: 'home',
  keywords: ['fence', 'fences', 'picket fence', 'backyard', 'back yard', 'front yard'],
  weak: ['yard'],
  except: ['on the fence'],
  outline: [
    ...posts.map((x, i): Piece => ({
      line: [[x - 0.06, 0.1], [x - 0.06, 0.74], [x, 0.88], [x + 0.06, 0.74], [x + 0.06, 0.1], [x - 0.06, 0.1]],
      width: 0.036,
      part: `post${i + 1}`,
    })),
    // The rails, seen between the posts.
    ...posts.slice(1).flatMap((x): Piece[] => [0.28, 0.58].map((y) => ({ line: [[x - 0.13, y], [x - 0.06, y]], width: 0.045 }))),
    { line: [[0.01, 0.28], [0.06, 0.28]], width: 0.045 },
    { line: [[0.01, 0.58], [0.06, 0.58]], width: 0.045 },
    { line: [[0.94, 0.28], [0.99, 0.28]], width: 0.045 },
    { line: [[0.94, 0.58], [0.99, 0.58]], width: 0.045 },
  ],
  motion: { kind: 'grow', parts: posts.map((_, i) => `post${i + 1}`), base: 0.1, seconds: 5 },
};
