import { disc } from './draw';
import type { Piece, Shape, XY } from './shape';

const HALF = Math.SQRT1_2;
/** A point `along` the strip from its middle and `across` it. */
const at = (along: number, across: number): XY => [0.5 + (along - across) * HALF, 0.5 + (along + across) * HALF];
const [END, RADIUS] = [0.36, 0.16];
const strip = [0, 1].flatMap((side) =>
  Array.from({ length: 13 }, (_, i): XY => {
    const turn = ((i * 15 - 90 + side * 180) * Math.PI) / 180;
    return at((side ? -END : END) + RADIUS * Math.cos(turn), RADIUS * Math.sin(turn));
  }),
);
const holes = ([[-0.06, -0.06], [0.06, -0.06], [-0.06, 0.06], [0.06, 0.06]] as const).map(
  ([along, across]): Piece => ({ fill: disc(...at(along, across), 0.024), weight: 2.4 }),
);

export const bandage: Shape = {
  id: 'bandage',
  label: 'Bandage',
  family: 'home',
  keywords: ['bandage', 'bandages', 'band-aid', 'band-aids', 'first aid', 'first aid kit', 'injury', 'injured'],
  outline: [
    { line: [...strip, strip[0]!], width: 0.045 },
    // The pad.
    { line: [at(-0.16, -RADIUS), at(-0.16, RADIUS)], width: 0.036 },
    { line: [at(0.16, -RADIUS), at(0.16, RADIUS)], width: 0.036 },
    ...holes,
  ],
  motion: { kind: 'rock', seconds: 3.4, degrees: 12 },
};
