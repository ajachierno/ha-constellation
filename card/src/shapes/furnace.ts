import type { Piece, Shape, XY } from './shape';

/** One of the burners' flames, over `x`. */
const flame = (x: number, part: string): Piece => ({
  line: ([[0.005, 0.19], [0.04, 0.12], [0.05, 0.05], [0.03, 0.005], [-0.03, 0.005], [-0.05, 0.05], [-0.042, 0.11], [-0.018, 0.085], [0.005, 0.19]] as const).map(([dx, dy]): XY => [x + dx, 0.36 + dy]),
  width: 0.03,
  weight: 1.4,
  part,
});

export const furnace: Shape = {
  id: 'furnace',
  label: 'Furnace',
  family: 'home',
  keywords: ['furnace', 'furnaces', 'gas furnace', 'furnace filter', 'furnace filters', 'furnace is on', 'furnace is off', 'furnace is running', 'forced air', 'air handler', 'ductwork'],
  outline: [
    // The cabinet, with its burners behind a window and the slots under them.
    { line: [[0.2, 0.04], [0.2, 0.66], [0.8, 0.66], [0.8, 0.04], [0.2, 0.04]], width: 0.048 },
    { line: [[0.28, 0.32], [0.28, 0.58], [0.72, 0.58], [0.72, 0.32], [0.28, 0.32]], width: 0.03 },
    flame(0.37, 'flame1'),
    flame(0.5, 'flame2'),
    flame(0.63, 'flame3'),
    ...[0.12, 0.18, 0.24].map((y): Piece => ({ line: [[0.32, y], [0.68, y]], width: 0.026 })),
    // The duct out of its top, to both sides.
    { line: [[0.36, 0.66], [0.36, 0.77], [0.03, 0.77]], width: 0.042 },
    { line: [[0.64, 0.66], [0.64, 0.77], [0.97, 0.77]], width: 0.042 },
    { line: [[0.03, 0.96], [0.97, 0.96]], width: 0.042 },
    // The warm air in it.
    { line: [[0.42, 0.865], [0.14, 0.865]], width: 0.028, part: 'air' },
    { line: [[0.19, 0.905], [0.14, 0.865], [0.19, 0.825]], width: 0.028, part: 'air' },
    { line: [[0.58, 0.865], [0.86, 0.865]], width: 0.028, part: 'air' },
    { line: [[0.81, 0.905], [0.86, 0.865], [0.81, 0.825]], width: 0.028, part: 'air' },
  ],
  motion: { kind: 'signal', parts: ['flame1', 'flame2', 'flame3', 'air'], seconds: 2, low: 0.3 },
};
