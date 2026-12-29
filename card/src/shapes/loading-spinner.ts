import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];

export const loadingSpinner: Shape = {
  id: 'loading-spinner',
  label: 'Loading spinner',
  family: 'data',
  keywords: ['still loading', 'loading screen', 'slow to load', 'buffering', 'loading spinner', 'page is loading'],
  // Each bar is thinner and fainter than the one ahead of it.
  outline: Array.from({ length: 10 }, (_, i): Piece => ({
    line: [around(MIDDLE, 0.23, 90 + i * 36), around(MIDDLE, 0.45, 90 + i * 36)],
    width: 0.1 - i * 0.008,
    weight: 1.9 - i * 0.16,
    part: 'bars',
  })),
  motion: { kind: 'hands', pivot: MIDDLE, turns: { bars: 2.4 } },
};
