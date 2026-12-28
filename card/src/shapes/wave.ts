import type { Piece, Shape, XY } from './shape';

const curve = (a: XY, b: XY, c: XY, d: XY): XY[] =>
  Array.from({ length: 15 }, (_, i): XY => {
    const [t, u] = [i / 14, 1 - i / 14];
    const mix = (k: 0 | 1) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
    return [mix(0), mix(1)];
  });
const ripple = (y: number, left: number, right: number): Piece => ({
  line: Array.from({ length: 33 }, (_, i): XY => {
    const x = left + ((right - left) * i) / 32;
    return [x, y + 0.025 * Math.sin((x / 0.32) * 2 * Math.PI)];
  }),
  width: 0.036,
  part: 'swell',
});

export const wave: Shape = {
  id: 'wave',
  label: 'Ocean wave',
  family: 'travel',
  keywords: ['ocean', 'beach', 'surf', 'surfing', 'waves', 'the sea', 'high tide', 'low tide', 'ocean sounds'],
  weak: ['wave', 'tide'],
  except: ['heat waves', 'sound waves'],
  outline: [
    // Up its back, over the crest and down to the lip.
    { line: curve([0.02, 0.28], [0.26, 0.3], [0.2, 0.92], [0.6, 0.92]), width: 0.048, part: 'crest' },
    { line: curve([0.6, 0.92], [0.84, 0.92], [0.98, 0.74], [0.9, 0.56]), width: 0.048, part: 'crest' },
    // Back under the lip, and down the face.
    { line: curve([0.9, 0.56], [0.84, 0.74], [0.62, 0.76], [0.55, 0.6]), width: 0.042, part: 'crest' },
    { line: curve([0.55, 0.6], [0.47, 0.42], [0.62, 0.28], [0.98, 0.28]), width: 0.048, part: 'crest' },
    { line: curve([0.24, 0.36], [0.33, 0.44], [0.33, 0.68], [0.5, 0.78]), width: 0.026, part: 'crest' },
    ripple(0.17, 0.04, 0.96),
    ripple(0.07, 0.14, 0.86),
 ],
  motion: [
    { kind: 'bob', part: 'crest', seconds: 3.6, y: 0.03 },
    { kind: 'bob', part: 'swell', seconds: 3.6, x: 0.03 },
 ],
};
