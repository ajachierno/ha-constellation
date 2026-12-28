import type { Piece, Shape } from './shape';

const COUNT = 5;
const [LEFT, FOOT, RUN, RISE] = [0.05, 0.06, 0.18, 0.115];
/** Each step: up, then along. */
const steps = Array.from({ length: COUNT }, (_, i): Piece => ({
  line: [
    [LEFT + i * RUN, FOOT + i * RISE],
    [LEFT + i * RUN, FOOT + (i + 1) * RISE],
    [LEFT + (i + 1) * RUN, FOOT + (i + 1) * RISE],
  ],
  width: 0.05,
  part: `step${i + 1}`,
}));
const posts = [0, 2, 4].map((i): Piece => {
  const x = LEFT + (i + 0.5) * RUN;
  const y = FOOT + (i + 1) * RISE;
  return { line: [[x, y], [x, y + 0.28]], width: 0.032 };
});

export const stairs: Shape = {
  id: 'stairs',
  label: 'Stairs',
  family: 'home',
  keywords: ['staircase', 'stairway', 'stairwell', 'flight of stairs', 'up the stairs', 'down the stairs', 'on the stairs'],
  // They say where a light is more often than they speak of stairs.
  weak: ['stairs', 'upstairs', 'downstairs'],
  outline: [
    ...steps,
    { line: [[0.95, 0.635], [0.95, FOOT], [LEFT, FOOT]], width: 0.035 },
    ...posts,
    // The handrail.
    { line: [[0.14, 0.455], [0.86, 0.915]], width: 0.045 },
  ],
  motion: { kind: 'signal', parts: steps.map(({ part }) => part!), seconds: 3, low: 0.35 },
};
