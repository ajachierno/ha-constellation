import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const MIDDLE: XY = [0.5, 0.5];
/** From above: the kerb between two roads, along one, round the ring and out along the next. */
const kerbs = [0, 90, 180, 270].map((turn): Piece => {
  const curve = Array.from({ length: 9 }, (_, i) => around(MIDDLE, 0.36, turn + 17 + i * 7));
  const end = (degrees: number, side: number): XY => {
    const [x, y] = around(MIDDLE, 0.48, degrees);
    const [dx, dy] = around([0, 0], 0.105 * side, degrees + 90);
    return [x + dx, y + dy];
  };
  return { line: [end(turn, 1), ...curve, end(turn + 90, -1)], width: 0.042 };
});
const arrows = [40, 160, 280].flatMap((from): Piece[] => {
  const tip = around(MIDDLE, 0.24, from + 80);
  return [
    { arc: [...MIDDLE, 0.24, from, from + 76], width: 0.034, weight: 1.3, part: 'arrows' },
    { line: [around(MIDDLE, 0.3, from + 62), tip, around(MIDDLE, 0.17, from + 60)], width: 0.034, weight: 1.3, part: 'arrows' },
  ];
});

export const roundabout: Shape = {
  id: 'roundabout',
  label: 'Roundabout',
  family: 'travel',
  keywords: ['roundabout', 'roundabouts', 'traffic circle', 'traffic circles', 'second exit', 'third exit', 'take the exit'],
  except: ['swings and roundabouts', 'roundabout way'],
  outline: [
    ...kerbs,
    { arc: [...MIDDLE, 0.09, 0, 360], width: 0.035 },
    ...arrows,
  ],
  // Anticlockwise, the way its arrows point.
  motion: { kind: 'hands', pivot: MIDDLE, turns: { arrows: -7 } },
};
