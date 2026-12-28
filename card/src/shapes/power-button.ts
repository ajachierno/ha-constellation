import type { Shape } from './shape';

export const powerButton: Shape = {
  id: 'power-button',
  label: 'Power button',
  family: 'tools',
  keywords: ['power button', 'power cycle', 'reboot', 'rebooted', 'rebooting', 'restart', 'restarted', 'restarting', 'shut down', 'standby'],
  outline: [
    { arc: [0.5, 0.45, 0.4, 122, 418], width: 0.06 },
    { line: [[0.5, 0.95], [0.5, 0.48]], width: 0.06, weight: 1.2 },
  ],
  motion: [
    { kind: 'pulse', seconds: 2.6, amount: 0.05 },
    { kind: 'flash', seconds: 2.6, low: 0.35 },
  ],
};
