import type { Piece, Shape, XY } from './shape';

const [SIN, COS] = [Math.sin(-0.7), Math.cos(-0.7)];
/** Leans a point of the upright drawing over to the right. */
const lean = ([x, y]: XY): XY => [0.51 + (x - 0.5) * COS - (y - 0.5) * SIN, 0.52 + (x - 0.5) * SIN + (y - 0.5) * COS];
/** One flat springy arm, wide where it is held and thin at its bent tip, on the side `side`. */
const arm = (side: 1 | -1): Piece[] => {
  const at = (across: number, y: number): XY => lean([0.5 + side * across, y]);
  return [
    {
      line: [
        at(0, 1.08), at(0.045, 1.06), at(0.06, 0.96), at(0.15, 0.62), at(0.18, 0.36), at(0.165, 0.2), at(0.035, 0.0),
        at(0.115, 0.2), at(0.11, 0.36), at(0.08, 0.6), at(0, 0.88),
      ],
      width: 0.034,
    },
    // The ridges to hold it by.
    ...[0.37, 0.44, 0.51].map((y): Piece => ({ line: [at(0.165 - (y - 0.36) * 0.12, y), at(0.12 - (y - 0.36) * 0.12, y)], width: 0.022 })),
  ];
};

export const tweezers: Shape = {
  id: 'tweezers',
  label: 'Tweezers',
  family: 'tools',
  keywords: ['tweezers', 'pair of tweezers', 'splinter', 'splinters', 'eyebrow', 'eyebrows', 'tick bite', 'remove the tick'],
  except: ['splinter group', 'raise eyebrows', 'raised eyebrows', 'raised some eyebrows'],
  outline: [
    ...arm(-1),
    ...arm(1),
    // The splinter it has hold of.
    { line: [lean([0.5, 0.07]), lean([0.5, -0.12])], width: 0.03 },
  ],
  motion: { kind: 'rock', seconds: 2.4, degrees: 9 },
};
