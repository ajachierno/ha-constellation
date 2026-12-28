import type { Piece, Shape, XY } from './shape';

/** Three lamps on a bar, the outer two turned in, each with its light on the floor. */
const lamps = ([[0.17, 0.27], [0.5, 0.5], [0.83, 0.73]] as const).map(([x, spot], i) => {
  const part = `cone${i + 1}`;
  const lean = (spot - x) * 0.18;
  const cone: XY[] = [[x - 0.06 + lean, 0.7], [spot - 0.15, 0.09], [spot + 0.15, 0.09], [x + 0.06 + lean, 0.7]];
  const lamp: Piece = { fill: [[x - 0.05, 0.9], [x + 0.05, 0.9], [x + 0.08 + lean, 0.74], [x - 0.08 + lean, 0.74]], weight: 1.8 };
  const light: Piece[] = [
    { line: cone, width: 0.024, weight: 1.1, part },
    { fill: cone, weight: 0.35, part },
    { arc: [spot, 0.09, 0.15, 0, 360], ry: 0.045, width: 0.024, part },
  ];
  return { part, pieces: [lamp, ...light] };
});

export const scene: Shape = {
  id: 'scene',
  label: 'Lighting scene',
  family: 'home',
  keywords: ['lighting scene', 'lighting scenes', 'light scene', 'light scenes'],
  // A video has them too, so not "scenes" as well.
  weak: ['scene'],
  except: ['behind the scenes', 'behind the scene'],
  outline: [{ line: [[0.03, 0.94], [0.97, 0.94]], width: 0.045 }, ...lamps.flatMap(({ pieces }) => pieces)],
  motion: { kind: 'signal', parts: lamps.map(({ part }) => part), seconds: 3.2, low: 0.15 },
};
