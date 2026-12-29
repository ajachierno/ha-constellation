import type { Shape } from './shape';

export const codeBrackets: Shape = {
  id: 'code-brackets',
  label: 'Code brackets',
  family: 'data',
  keywords: ['source code', 'coding', 'lines of code', 'computer code', 'computer programming', 'html', 'javascript', 'yaml'],
  outline: [
    { line: [[0.29, 0.77], [0.04, 0.5], [0.29, 0.23]], width: 0.075, part: 'open' },
    { line: [[0.41, 0.14], [0.59, 0.86]], width: 0.07, part: 'slash' },
    { line: [[0.71, 0.77], [0.96, 0.5], [0.71, 0.23]], width: 0.075, part: 'close' },
  ],
  motion: { kind: 'signal', parts: ['open', 'slash', 'close'], seconds: 2.8, low: 0.35 },
};
