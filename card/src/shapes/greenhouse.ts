import type { Piece, Shape, XY } from './shape';

/** A pointed blade from `a` to `b` and back, `half` its length wide to each side. */
const blade = ([ax, ay]: XY, [bx, by]: XY, half: number): XY[] =>
  Array.from({ length: 21 }, (_, i): XY => {
    const t = i <= 10 ? i / 10 : 2 - i / 10;
    const off = half * Math.sin(Math.PI * t) * (i <= 10 ? 1 : -1);
    return [ax + (bx - ax) * t - (by - ay) * off, ay + (by - ay) * t + (bx - ax) * off];
  });

/** The long side's bars, each going on up the roof to the ridge. */
const bars = [0.613, 0.787].map((x): Piece => ({ line: [[x, 0.1], [x, 0.52], [x - 0.2, 0.86]], width: 0.022 }));

export const greenhouse: Shape = {
  id: 'greenhouse',
  label: 'Greenhouse',
  family: 'home',
  keywords: ['greenhouse', 'greenhouses', 'hothouse', 'the conservatory', 'polytunnel', 'grow tent'],
  except: ['greenhouse gas', 'greenhouse gases', 'greenhouse effect', 'greenhouse emissions'],
  outline: [
    // The gable end and its door.
    { line: [[0.04, 0.1], [0.04, 0.52], [0.24, 0.86], [0.44, 0.52], [0.44, 0.1], [0.04, 0.1]], width: 0.042 },
    { line: [[0.04, 0.52], [0.44, 0.52]], width: 0.026 },
    { line: [[0.15, 0.1], [0.15, 0.42], [0.33, 0.42], [0.33, 0.1]], width: 0.028 },
    { line: [[0.24, 0.52], [0.24, 0.86]], width: 0.022 },
    // The long side.
    { line: [[0.24, 0.86], [0.76, 0.86], [0.96, 0.52], [0.96, 0.1], [0.44, 0.1]], width: 0.042 },
    { line: [[0.44, 0.52], [0.96, 0.52]], width: 0.032 },
    ...bars,
    // What grows inside.
    ...[0.527, 0.7, 0.873].flatMap((x): Piece[] => [
      { line: [[x, 0.12], [x, 0.23]], width: 0.026, part: 'plants' },
      { line: blade([x, 0.23], [x - 0.055, 0.42], 0.17), width: 0.024, part: 'plants' },
      { line: blade([x, 0.23], [x + 0.055, 0.42], 0.17), width: 0.024, part: 'plants' },
    ]),
  ],
  motion: { kind: 'sway', seconds: 6, degrees: 26 },
  depth: 0.14,
};
