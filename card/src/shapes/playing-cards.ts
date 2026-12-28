import { rounded } from './draw';
import type { Shape, XY } from './shape';

/** A spade about a centre. */
const spade = (cx: number, cy: number, size: number): XY[] =>
  ([
    [0, 0.6], [0.16, 0.34], [0.42, 0.1], [0.5, -0.1], [0.42, -0.28], [0.24, -0.32], [0.06, -0.2], [0.15, -0.55],
    [-0.15, -0.55], [-0.06, -0.2], [-0.24, -0.32], [-0.42, -0.28], [-0.5, -0.1], [-0.42, 0.1], [-0.16, 0.34],
  ] as const).map(([x, y]): XY => [cx + x * size, cy + y * size]);
const [CX, CY] = [0.64, 0.43];
const big = spade(CX, CY, 0.3);
/** The letter in the corner, and again the other way up in the far one. */
const letter: XY[] = [[0.415, 0.65], [0.46, 0.77], [0.505, 0.65]];
const bar: XY[] = [[0.435, 0.69], [0.485, 0.69]];
const turned = (line: readonly XY[]) => line.map(([x, y]): XY => [2 * CX - x, 2 * CY - y]);

export const playingCards: Shape = {
  id: 'playing-cards',
  label: 'Playing cards',
  family: 'home',
  keywords: ['playing cards', 'card game', 'card games', 'deck of cards', 'poker', 'poker night', 'blackjack', 'solitaire', 'casino'],
  outline: [
    { line: rounded(0.36, 0.04, 0.92, 0.82, 0.05), width: 0.042, weight: 1.2 },
    // What shows of the card behind.
    { line: [[0.62, 0.86], [0.59, 0.95], [0.55, 0.965], [0.11, 0.855], [0.08, 0.81], [0.24, 0.15], [0.28, 0.11], [0.33, 0.115]], width: 0.036 },
    { fill: big, weight: 0.8 },
    { line: [...big, big[0]!], width: 0.02 },
    { line: letter, width: 0.022, weight: 1.3 },
    { line: bar, width: 0.018 },
    { line: turned(letter), width: 0.022, weight: 1.3 },
    { line: turned(bar), width: 0.018 },
  ],
  motion: { kind: 'sway', seconds: 5, degrees: 30 },
};
