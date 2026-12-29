import { around } from './draw';
import type { Piece, Shape, XY } from './shape';

/** A pointed blade from `a` to `b` and back, `half` its length wide to each side. */
const blade = ([ax, ay]: XY, [bx, by]: XY, half: number): XY[] =>
  Array.from({ length: 21 }, (_, i): XY => {
    const t = i <= 10 ? i / 10 : 2 - i / 10;
    const off = half * Math.sin(Math.PI * t) * (i <= 10 ? 1 : -1);
    return [ax + (bx - ax) * t - (by - ay) * off, ay + (by - ay) * t + (bx - ax) * off];
  });

const inside = (area: readonly XY[], [x, y]: XY): boolean =>
  area.reduce((hit, [ax, ay], i) => {
    const [bx, by] = area[(i + 1) % area.length]!;
    return ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !hit : hit;
  }, false);
const FOOT: XY = [0.5, 0.24];
/** Petals from the front one to the back: how far round, how long and how wide. */
const petals = ([[90, 0.5, 0.25], [118, 0.56, 0.23], [62, 0.56, 0.23], [146, 0.52, 0.2], [34, 0.52, 0.2], [168, 0.47, 0.14], [12, 0.47, 0.14]] as const).map(
  ([degrees, long, half]) => blade(FOOT, around(FOOT, long, degrees), half),
);
/** Each petal, less what the ones in front of it hide. */
const seen = petals.flatMap((petal, p): Piece[] => {
  const runs: XY[][] = [[]];
  petal.slice(1).forEach((end, i) => {
    const start = petal[i]!;
    for (let k = 0; k < 8; k++) {
      const at: XY = [start[0] + ((end[0] - start[0]) * k) / 8, start[1] + ((end[1] - start[1]) * k) / 8];
      if (petals.slice(0, p).some((front) => inside(front, at))) runs.push([]);
      else runs.at(-1)!.push(at);
    }
  });
  return runs.filter((run) => run.length > 3).map((line) => ({ line, width: 0.038 }));
});

export const lotus: Shape = {
  id: 'lotus',
  label: 'Lotus flower',
  family: 'home',
  keywords: ['lotus', 'lotuses', 'lotus flower', 'lotus flowers', 'lotus blossom', 'water lily', 'water lilies'],
  except: ['lotus position', 'lotus pose'],
  outline: [
    ...seen,
    // The water it floats on.
    { line: [[0.1, 0.19], [0.9, 0.19]], width: 0.034 },
    { line: [[0.26, 0.11], [0.74, 0.11]], width: 0.028 },
  ],
  motion: { kind: 'bob', seconds: 4, y: 0.025 },
};
