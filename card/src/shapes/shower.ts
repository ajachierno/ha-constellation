import type { Piece, Shape } from './shape';

/** Three rows of water, spreading as they go down. */
const rows = [0.42, 0.28, 0.14].map((y, row): Piece[] =>
  [-1.5, -0.5, 0.5, 1.5].map((off): Piece => {
    const at = 0.4 + off * (0.13 + row * 0.02);
    return { line: [[at, y], [at + off * 0.01, y - 0.08]], width: 0.032, part: `row${row + 1}` };
  }),
);

export const shower: Shape = {
  id: 'shower',
  label: 'Shower',
  family: 'home',
  keywords: ['the shower', 'your shower', 'take a shower', 'hot shower', 'shower head', 'showerhead', 'showering'],
  // Often rain.
  weak: ['shower', 'bathroom'],
  except: [],
  outline: [
    // The pipe, up the wall and over.
    { line: [[0.9, 0.06], [0.9, 0.8]], width: 0.05 },
    { arc: [0.77, 0.8, 0.13, 0, 90], width: 0.05 },
    { line: [[0.77, 0.93], [0.4, 0.93], [0.4, 0.74]], width: 0.05 },
    // The head.
    { arc: [0.4, 0.52, 0.26, 0, 180], ry: 0.22, width: 0.045 },
    { line: [[0.12, 0.52], [0.68, 0.52]], width: 0.05 },
    ...rows.flat(),
 ],
  motion: { kind: 'fall', parts: ['row3', 'row2', 'row1'], seconds: 1.6, distance: 0.1 },
};
