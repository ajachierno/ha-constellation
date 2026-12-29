import { rounded } from './draw';
import type { Shape } from './shape';

export const inhaler: Shape = {
  id: 'inhaler',
  label: 'Inhaler',
  family: 'data',
  keywords: ['inhalers', 'your inhaler', 'rescue inhaler', 'asthma inhaler', 'two puffs', 'albuterol', 'wheezing', 'shortness of breath', 'asthma attack'],
  outline: [
    // The canister, standing out of the top.
    { line: rounded(0.16, 0.72, 0.4, 0.96, 0.04), width: 0.04 },
    // The holder, with the part for the mouth at its foot.
    {
      line: [
        [0.1, 0.72], [0.46, 0.72], [0.46, 0.36], [0.68, 0.36], [0.68, 0.06], [0.2, 0.06], [0.13, 0.09], [0.1, 0.16], [0.1, 0.72],
      ],
      width: 0.047,
    },
    { line: [[0.58, 0.36], [0.58, 0.06]], width: 0.028 },
    { line: rounded(0.18, 0.32, 0.38, 0.6, 0.03), width: 0.024 },
    // The puff.
    { line: [[0.76, 0.3], [0.92, 0.38]], width: 0.034, part: 'puff1' },
    { line: [[0.77, 0.21], [0.95, 0.21]], width: 0.034, part: 'puff2' },
    { line: [[0.76, 0.12], [0.92, 0.04]], width: 0.034, part: 'puff3' },
  ],
  motion: { kind: 'signal', parts: ['puff1', 'puff2', 'puff3'], seconds: 1.8, low: 0.15 },
};
