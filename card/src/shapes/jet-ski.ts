import type { Shape, XY } from './shape';

const wave = (y: number, from: number, to: number): XY[] =>
  Array.from({ length: 33 }, (_, i): XY => {
    const x = from + ((to - from) * i) / 32;
    return [x, y + 0.022 * Math.sin(x * 26)];
  });

/** A rider astride it, and the jet of water behind. */
export const jetSki: Shape = {
  id: 'jet-ski',
  label: 'Jet ski',
  family: 'travel',
  keywords: ['jet ski', 'jet skis', 'jet skiing', 'jet skier', 'jetski', 'jetskis', 'personal watercraft', 'water scooter'],
  outline: [
    { line: [[0.2, 0.22], [0.16, 0.38], [0.24, 0.46], [0.48, 0.46], [0.58, 0.6], [0.67, 0.6], [0.78, 0.48], [0.98, 0.42], [0.84, 0.24], [0.2, 0.22]], width: 0.042, part: 'ski' },
    { line: [[0.18, 0.34], [0.6, 0.34], [0.9, 0.36]], width: 0.022, part: 'ski' },
    { line: [[0.61, 0.6], [0.55, 0.69]], width: 0.036, weight: 1.4, part: 'ski' },
    { arc: [0.43, 0.87, 0.075, 0, 360], width: 0.034, part: 'ski' },
    { line: [[0.38, 0.77], [0.29, 0.51], [0.46, 0.54], [0.44, 0.38]], width: 0.042, weight: 1.2, part: 'ski' },
    { line: [[0.38, 0.75], [0.44, 0.63], [0.56, 0.68]], width: 0.034, part: 'ski' },
    { line: [[0.14, 0.3], [0.08, 0.38], [0.03, 0.52]], width: 0.026, weight: 1.2, part: 'spray1' },
    { line: [[0.14, 0.26], [0.07, 0.3], [0.02, 0.37]], width: 0.026, weight: 1.2, part: 'spray2' },
    { line: wave(0.11, 0.02, 0.98), width: 0.034, part: 'sea' },
  ],
  motion: [
    { kind: 'bob', seconds: 1.8, y: 0.025, part: 'ski' },
    { kind: 'signal', parts: ['spray1', 'spray2'], seconds: 1, low: 0.3 },
    { kind: 'bob', seconds: 2.4, x: 0.02, part: 'sea' },
  ],
};
