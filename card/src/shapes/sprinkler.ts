import { around, mirrored, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

const NOZZLE: XY = [0.5, 0.36];
/** The spray: dashes that fan out from the head, in three rings. */
const rings = [0.12, 0.28, 0.44].flatMap((out, i): Piece[] =>
  [22, 56, 90, 124, 158].map((turn) => ({
    line: [around(NOZZLE, out, turn), around(NOZZLE, out + 0.085, turn)],
    width: 0.042,
    part: `ring${i + 1}`,
  })),
);

export const sprinkler: Shape = {
  id: 'sprinkler',
  label: 'Sprinkler',
  family: 'home',
  keywords: ['sprinkler', 'sprinklers', 'irrigation', 'sprinkler system', 'watering the lawn', 'water the lawn', 'sprinkler zone'],
  outline: [
    ...rings,
    // The head, up out of the ground.
    { line: rounded(0.39, 0.25, 0.61, 0.38, 0.025), width: 0.04 },
    { line: [[0.44, 0.25], [0.44, 0.07]], width: 0.038 },
    { line: [[0.56, 0.25], [0.56, 0.07]], width: 0.038 },
    { line: [[0.04, 0.07], [0.96, 0.07]], width: 0.042 },
    // Grass.
    ...mirrored([[0.08, 0.07], [0.12, 0.19], [0.17, 0.07], [0.22, 0.24], [0.27, 0.07], [0.31, 0.17], [0.35, 0.07]], { width: 0.026 }),
  ],
  motion: { kind: 'signal', parts: ['ring1', 'ring2', 'ring3'], seconds: 2.2, low: 0.25 },
};
