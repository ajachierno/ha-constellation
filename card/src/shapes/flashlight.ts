import type { Piece, Shape, XY } from './shape';

/** Drawn level, then tipped up about the middle. */
const tipped = (points: readonly XY[]): XY[] => {
  const [c, s] = [Math.cos(Math.PI / 6), Math.sin(Math.PI / 6)];
  return points.map(([x, y]): XY => [0.5 + (x - 0.5) * c - (y - 0.5) * s, 0.5 + (x - 0.5) * s + (y - 0.5) * c]);
};
const rays = ([[0.64, 0.7], [0.5, 0.5], [0.36, 0.3]] as const).map(([from, to], i): Piece => ({
  line: tipped([[0.77, from], [0.94, to]]),
  width: 0.036,
  part: `ray${i + 1}`,
}));

export const flashlight: Shape = {
  id: 'flashlight',
  label: 'Flashlight',
  family: 'tools',
  keywords: ['flashlight', 'flashlights', 'torch', 'torches', 'headlamp'],
  outline: [
    { line: tipped([[0.0, 0.42], [0.42, 0.42], [0.42, 0.58], [0.0, 0.58], [0.0, 0.42]]), width: 0.042 },
    { line: tipped([[0.06, 0.42], [0.06, 0.58]]), width: 0.026 },
    // The head.
    { line: tipped([[0.42, 0.42], [0.55, 0.32], [0.68, 0.32], [0.68, 0.68], [0.55, 0.68], [0.42, 0.58]]), width: 0.042 },
    { line: tipped([[0.56, 0.32], [0.56, 0.68]]), width: 0.028 },
    // The button.
    { line: tipped([[0.19, 0.5], [0.3, 0.5]]), width: 0.05 },
    ...rays,
  ],
  motion: { kind: 'signal', parts: rays.map((_, i) => `ray${i + 1}`), seconds: 2.2, low: 0.2 },
};
