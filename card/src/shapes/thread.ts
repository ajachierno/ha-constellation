import { disc, rounded } from './draw';
import type { Piece, Shape, XY } from './shape';

/** The mesh that the loose end leads to. */
const NODES = [[0.68, 0.34], [0.92, 0.5], [0.9, 0.14]] as const satisfies readonly XY[];

export const thread: Shape = {
  id: 'thread',
  label: 'Thread',
  family: 'home',
  keywords: ['thread border router', 'thread network', 'thread devices', 'over thread'],
  weak: ['thread'],
  // A reel of thread, and not the mark of the standard.
  outline: [
    { line: rounded(0.03, 0.82, 0.53, 0.95, 0.03), width: 0.035 },
    { line: rounded(0.03, 0.05, 0.53, 0.18, 0.03), width: 0.035 },
    // What is wound on it, a turn at a time.
    { line: [[0.1, 0.8], [0.08, 0.5], [0.1, 0.2]], width: 0.03 },
    { line: [[0.46, 0.8], [0.48, 0.5], [0.46, 0.2]], width: 0.03 },
    ...[0.68, 0.56, 0.44, 0.32].map((y): Piece => ({ line: [[0.09, y - 0.03], [0.47, y + 0.05]], width: 0.026 })),
    { line: [[0.47, 0.62], [0.53, 0.66], [0.59, 0.66], [0.63, 0.61], [0.63, 0.54], [0.61, 0.47], [0.62, 0.4], NODES[0]], width: 0.026 },
    { line: [...NODES, NODES[0]], width: 0.022 },
    ...NODES.map(([x, y], i): Piece => ({ fill: disc(x, y, 0.065), weight: 2.2, part: `node${i + 1}` })),
  ],
  motion: { kind: 'signal', parts: ['node1', 'node2', 'node3'], seconds: 3, low: 0.25 },
};
