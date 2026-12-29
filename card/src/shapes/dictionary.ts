import { rounded } from './draw';
import type { Piece, Shape } from './shape';

/** The finger tabs down the edge of the pages. */
const tabs = [0.74, 0.58, 0.42, 0.26].map((y, i): Piece => ({
  line: [[0.85, y + 0.05], [0.95, y + 0.05], [0.95, y - 0.05], [0.85, y - 0.05]],
  width: 0.026,
  part: `tab${i + 1}`,
}));

/** A thick book with A to Z on its cover. */
export const dictionary: Shape = {
  id: 'dictionary',
  label: 'Dictionary',
  family: 'data',
  keywords: ['dictionary', 'dictionaries', 'definition', 'definitions', 'is defined as', 'word of the day', 'thesaurus', 'synonym', 'synonyms', 'encyclopedia', 'look it up in the dictionary'],
  outline: [
    { line: rounded(0.06, 0.05, 0.85, 0.95, 0.05), width: 0.046 },
    // The spine.
    { line: [[0.18, 0.05], [0.18, 0.95]], width: 0.03 },
    { line: [[0.25, 0.46], [0.345, 0.74], [0.44, 0.46]], width: 0.042, weight: 1.3 },
    { line: [[0.285, 0.55], [0.405, 0.55]], width: 0.034, weight: 1.3 },
    { line: [[0.49, 0.6], [0.55, 0.6]], width: 0.034, weight: 1.3 },
    { line: [[0.6, 0.74], [0.77, 0.74], [0.6, 0.46], [0.77, 0.46]], width: 0.042, weight: 1.3 },
    { line: [[0.31, 0.26], [0.72, 0.26]], width: 0.032 },
    ...tabs,
  ],
  motion: { kind: 'signal', parts: ['tab1', 'tab2', 'tab3', 'tab4'], seconds: 3, low: 0.25 },
  depth: 0.14,
};
