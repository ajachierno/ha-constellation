import { rounded } from './draw';
import type { Piece, Shape } from './shape';

const TOP = 0.8;
/** Each hangs from the ledge between `left` and `right`, down to `tip`. */
const icicles = ([[0.07, 0.25, 0.42], [0.25, 0.47, 0.14], [0.47, 0.63, 0.5], [0.63, 0.81, 0.27], [0.81, 0.93, 0.55]] as const).map(
  ([left, right, tip]): Piece => {
    const middle = (left + right) / 2;
    const near = (right - left) * 0.2;
    const neck = TOP - (TOP - tip) * 0.45;
    return { line: [[left, TOP], [middle - near, neck], [middle, tip], [middle + near, neck], [right, TOP]], width: 0.036 };
  },
);

export const icicle: Shape = {
  id: 'icicle',
  label: 'Icicle',
  family: 'weather',
  keywords: ['icicle', 'icicles', 'ice dam', 'ice dams', 'ice storm', 'frozen pipe', 'below freezing'],
  outline: [
    { line: rounded(0.03, TOP, 0.97, 0.96, 0.05), width: 0.044 },
    ...icicles,
    // A drop off the longest.
    { line: [[0.36, 0.1], [0.335, 0.05], [0.36, 0.025], [0.385, 0.05], [0.36, 0.1]], width: 0.026, weight: 1.6, part: 'drop' },
 ],
  motion: { kind: 'fall', parts: ['drop'], seconds: 2.4, distance: 0.12 },
};
