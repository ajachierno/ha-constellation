import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const arcs = [0.13, 0.22, 0.31].map((radius, i): Piece => ({
  arc: [0.66, 0.55, radius, -42, 42],
  width: 0.04,
  weight: 1.4,
  part: `arc${i + 1}`,
}));

export const megaphone: Shape = {
  id: 'megaphone',
  label: 'Megaphone',
  family: 'media',
  keywords: ['social media', 'announcement', 'announcements'],
  weak: ['post', 'posts'],
  outline: [
    { line: rounded(0.03, 0.42, 0.22, 0.68, 0.04), width: 0.04 },
    { line: [[0.22, 0.66], [0.62, 0.88], [0.62, 0.22], [0.22, 0.44]], width: 0.045 },
    // The rim of the horn, and the grip underneath.
    { line: [[0.66, 0.92], [0.66, 0.18]], width: 0.045 },
    { line: [[0.12, 0.42], [0.18, 0.12], [0.32, 0.12], [0.28, 0.39]], width: 0.04 },
    ...arcs,
  ],
  motion: { kind: 'signal', parts: ['arc1', 'arc2', 'arc3'], seconds: 2.4, low: 0.12 },
};
