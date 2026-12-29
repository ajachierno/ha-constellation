import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];

export const cd: Shape = {
  id: 'cd',
  label: 'Compact disc',
  family: 'media',
  keywords: ['cd', 'cds', 'compact disc', 'compact discs', 'cd player', 'dvd', 'dvds', 'dvd player', 'blu ray'],
  // The savings account.
  except: ['cd rate', 'cd rates', 'cd ladder', 'bank cd', 'month cd', 'year cd', 'cd matures'],
  outline: [
    { arc: [...MIDDLE, 0.46, 0, 360], width: 0.046 },
    { arc: [...MIDDLE, 0.16, 0, 360], width: 0.032 },
    { arc: [...MIDDLE, 0.065, 0, 360], width: 0.03 },
    // The shine on it, which goes round.
    ...[0.25, 0.31, 0.37].flatMap((radius): Piece[] => [
      { arc: [...MIDDLE, radius, 28, 68], width: 0.026, part: 'shine' },
      { arc: [...MIDDLE, radius, 208, 248], width: 0.026, part: 'shine' },
    ]),
  ],
  motion: { kind: 'hands', pivot: MIDDLE, turns: { shine: 3 } },
};
