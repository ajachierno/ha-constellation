import type { Shape, XY } from './shape';

const edge: XY[] = [
  [0.2, 0.05], [0.2, 0.88], [0.22, 0.93], [0.27, 0.95], [0.73, 0.95], [0.78, 0.93], [0.8, 0.88], [0.8, 0.05], [0.5, 0.29], [0.2, 0.05],
];

export const bookmark: Shape = {
  id: 'bookmark',
  label: 'Bookmark',
  family: 'data',
  keywords: ['bookmark', 'bookmarks', 'bookmarked', 'saved for later', 'save it for later', 'reading list', 'where you left off'],
  outline: [
    { line: edge, width: 0.06 },
    { fill: edge, weight: 0.12 },
  ],
  motion: { kind: 'shift', seconds: 2.8, y: -0.06 },
};
