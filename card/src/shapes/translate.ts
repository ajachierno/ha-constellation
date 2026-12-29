import type { Shape } from './shape';

/** One speech bubble in the Latin alphabet, and one answering it in Chinese. */
export const translate: Shape = {
  id: 'translate',
  label: 'Translate',
  family: 'data',
  keywords: ['translate', 'translates', 'translated', 'translation', 'translations', 'translator', 'in spanish', 'in french', 'in german', 'in italian', 'in japanese', 'in chinese', 'foreign language'],
  weak: ['language', 'languages'],
  outline: [
    { line: [[0.13, 0.5], [0.04, 0.5], [0.04, 0.96], [0.52, 0.96], [0.52, 0.5], [0.27, 0.5], [0.13, 0.37], [0.13, 0.5]], width: 0.042, part: 'first' },
    { line: [[0.16, 0.58], [0.28, 0.88], [0.4, 0.58]], width: 0.042, weight: 1.2, part: 'first' },
    { line: [[0.2, 0.68], [0.36, 0.68]], width: 0.034, weight: 1.2, part: 'first' },
    { line: [[0.87, 0.16], [0.96, 0.16], [0.96, 0.64], [0.45, 0.64], [0.45, 0.16], [0.73, 0.16], [0.87, 0.03], [0.87, 0.16]], width: 0.042, part: 'second' },
    // The Chinese character for writing.
    { line: [[0.705, 0.58], [0.705, 0.5]], width: 0.034, weight: 1.2, part: 'second' },
    { line: [[0.55, 0.49], [0.86, 0.49]], width: 0.034, weight: 1.2, part: 'second' },
    { line: [[0.79, 0.49], [0.72, 0.35], [0.56, 0.23]], width: 0.034, weight: 1.2, part: 'second' },
    { line: [[0.62, 0.49], [0.69, 0.35], [0.85, 0.23]], width: 0.034, weight: 1.2, part: 'second' },
  ],
  motion: { kind: 'signal', parts: ['first', 'second'], seconds: 3, low: 0.3 },
};
