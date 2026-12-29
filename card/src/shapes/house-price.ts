import type { Shape } from './shape';

export const housePrice: Shape = {
  id: 'house-price',
  label: 'House price',
  family: 'money',
  keywords: ['house price', 'house prices', 'home price', 'home prices', 'home value', 'housing market', 'real estate', 'realtor', 'property value', 'for sale'],
  outline: [
    { line: [[0.02, 0.57], [0.41, 0.95], [0.8, 0.57]], width: 0.05, weight: 1.2 },
    { line: [[0.12, 0.62], [0.12, 0.06], [0.49, 0.06]], width: 0.042 },
    { line: [[0.23, 0.06], [0.23, 0.34], [0.39, 0.34], [0.39, 0.06]], width: 0.034 },
    // The tag hangs from the eaves.
    { line: [[0.77, 0.6], [0.77, 0.455]], width: 0.026 },
    { line: [[0.77, 0.52], [0.57, 0.41], [0.57, 0.04], [0.97, 0.04], [0.97, 0.41], [0.77, 0.52]], width: 0.042, part: 'tag' },
    { arc: [0.77, 0.43, 0.024, 0, 360], width: 0.02, weight: 1.4, part: 'tag' },
    { arc: [0.77, 0.26, 0.06, 25, 270], ry: 0.045, width: 0.034, weight: 1.4, part: 'tag' },
    { arc: [0.77, 0.17, 0.06, 90, -155], ry: 0.045, width: 0.034, weight: 1.4, part: 'tag' },
    { line: [[0.77, 0.34], [0.77, 0.09]], width: 0.024, weight: 1.4, part: 'tag' },
  ],
  motion: { kind: 'bob', part: 'tag', seconds: 2.8, y: 0.014 },
};
