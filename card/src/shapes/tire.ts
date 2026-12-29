import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

const HUB: XY = [0.5, 0.5];
const part = 'wheel';
const treads = Array.from({ length: 24 }, (_, i): Piece => ({
  line: [around(HUB, 0.375, i * 15), around(HUB, 0.45, i * 15 + 6)],
  width: 0.026,
  part,
}));
const spokes = [90, 162, 234, 306, 18].flatMap((turn): Piece[] => [
  { line: [around(HUB, 0.09, turn - 24), around(HUB, 0.235, turn - 9)], width: 0.022, part },
  { line: [around(HUB, 0.09, turn + 24), around(HUB, 0.235, turn + 9)], width: 0.022, part },
]);

export const tire: Shape = {
  id: 'tire',
  label: 'Tire',
  family: 'travel',
  keywords: ['tire', 'tires', 'flat tire', 'spare tire', 'tire pressure', 'tyre', 'tyres', 'snow tires', 'wheel alignment'],
  except: ['tires you out', 'tire you out', 'tire yourself out', 'tires out', 'tire out'],
  outline: [
    { arc: [...HUB, 0.465, 0, 360], width: 0.045 },
    { arc: [...HUB, 0.36, 0, 360], width: 0.022 },
    { arc: [...HUB, 0.25, 0, 360], width: 0.04 },
    { arc: [...HUB, 0.075, 0, 360], width: 0.03 },
    ...treads,
    ...spokes,
  ],
  motion: { kind: 'hands', pivot: HUB, turns: { wheel: 6 } },
};
