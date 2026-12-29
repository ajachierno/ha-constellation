import type { Shape } from './shape';

export const firewall: Shape = {
  id: 'firewall',
  label: 'Firewall',
  family: 'tools',
  keywords: ['firewall', 'firewalls', 'firewall rule', 'firewall rules', 'firewall settings', 'network firewall', 'blocked by the firewall'],
  outline: [
    { line: [[0.04, 0.03], [0.96, 0.03], [0.96, 0.48], [0.04, 0.48], [0.04, 0.03]], width: 0.042 },
    { line: [[0.04, 0.33], [0.96, 0.33]], width: 0.03 },
    { line: [[0.04, 0.18], [0.96, 0.18]], width: 0.03 },
    { line: [[0.35, 0.33], [0.35, 0.48]], width: 0.03 },
    { line: [[0.65, 0.33], [0.65, 0.48]], width: 0.03 },
    { line: [[0.2, 0.18], [0.2, 0.33]], width: 0.03 },
    { line: [[0.5, 0.18], [0.5, 0.33]], width: 0.03 },
    { line: [[0.8, 0.18], [0.8, 0.33]], width: 0.03 },
    { line: [[0.35, 0.03], [0.35, 0.18]], width: 0.03 },
    { line: [[0.65, 0.03], [0.65, 0.18]], width: 0.03 },
    // The flame on top of the wall.
    {
      line: [
        ...([[0.42, 0.53], [0.33, 0.58], [0.29, 0.67], [0.31, 0.76], [0.37, 0.83], [0.4, 0.77], [0.46, 0.86], [0.47, 0.98]] as const),
        ...([[0.58, 0.91], [0.67, 0.8], [0.71, 0.68], [0.68, 0.59], [0.59, 0.53], [0.42, 0.53]] as const),
      ],
      width: 0.04,
      part: 'flame',
    },
    { line: [[0.46, 0.55], [0.43, 0.62], [0.51, 0.75], [0.58, 0.63], [0.55, 0.55]], width: 0.026, part: 'flame' },
  ],
  motion: { kind: 'pulse', seconds: 1.4, amount: 0.08, part: 'flame', centre: [0.5, 0.53] },
};
