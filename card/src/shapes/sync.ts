import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
const RADIUS = 0.38;
/** One arrow, going clockwise to its tip at `end` degrees. */
const arrow = (end: number): Piece[] => {
  const tip = around(MIDDLE, RADIUS, end);
  return [
    { arc: [...MIDDLE, RADIUS, end + 142, end], width: 0.055, part: 'arrows' },
    // The curve is still coming round, so the head leans back with it.
    { line: [around(tip, 0.2, end + 58), tip, around(tip, 0.2, end + 148)], width: 0.055, part: 'arrows' },
  ];
};

export const sync: Shape = {
  id: 'sync',
  label: 'Sync',
  family: 'data',
  keywords: ['syncing', 'refresh', 'refreshed', 'refreshing', 'reload', 'reloaded', 'reloading', 'updating'],
  weak: ['update', 'updated', 'updates'],
  outline: [...arrow(15), ...arrow(195)],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { arrows: 3 } },
};
