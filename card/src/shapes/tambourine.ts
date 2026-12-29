import type { Piece, Shape, XY } from './shape';

const [RX, RY, TOP, DEEP] = [0.45, 0.2, 0.67, 0.27];
/** A place on the front of the hoop, `down` from its top edge. */
const front = (degrees: number, down: number): XY => {
  const angle = (degrees * Math.PI) / 180;
  return [0.5 + RX * Math.cos(angle), TOP - down + RY * Math.sin(angle)];
};

/** A pair of little cymbals on a pin, in a slot in the hoop. Those at the sides are seen narrower. */
const jingles = (degrees: number, half: number): Piece[] => {
  const [x, y] = front(degrees, DEEP / 2);
  return [
    { arc: [x, y + 0.035, half, 0, 360], ry: 0.022, width: 0.026, weight: 1.2 },
    { arc: [x, y - 0.035, half, 0, 360], ry: 0.022, width: 0.026, weight: 1.2 },
    { line: [[x, y + 0.095], [x, y - 0.095]], width: 0.02 },
  ];
};

export const tambourine: Shape = {
  id: 'tambourine',
  label: 'Tambourine',
  family: 'media',
  keywords: ['tambourine', 'tambourines', 'tambourine player', 'folk music', 'gospel music'],
  outline: [
    // The hoop: its two top edges, its sides and its foot.
    { arc: [0.5, TOP, RX, 0, 360], ry: RY, width: 0.042, weight: 1.1 },
    { arc: [0.5, TOP, RX - 0.07, 0, 360], ry: RY - 0.05, width: 0.026 },
    { line: [front(180, 0), front(180, DEEP)], width: 0.042 },
    { line: [front(0, 0), front(0, DEEP)], width: 0.042 },
    { arc: [0.5, TOP - DEEP, RX, 180, 360], ry: RY, width: 0.042, weight: 1.1 },
    ...jingles(212, 0.055),
    ...jingles(250, 0.075),
    ...jingles(290, 0.075),
    ...jingles(328, 0.055),
  ],
  motion: { kind: 'rock', seconds: 0.9, degrees: 10 },
};
