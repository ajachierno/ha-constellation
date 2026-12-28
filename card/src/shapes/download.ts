import type { Shape } from './shape';

export const download: Shape = {
  id: 'download',
  label: 'Download',
  family: 'data',
  keywords: ['download', 'downloads', 'downloaded', 'downloading', 'software update', 'firmware update', 'install', 'installed', 'installing'],
  outline: [
    { line: [[0.5, 0.95], [0.5, 0.36]], width: 0.055, part: 'arrow' },
    { line: [[0.28, 0.57], [0.5, 0.35], [0.72, 0.57]], width: 0.055, part: 'arrow' },
    { line: [[0.08, 0.34], [0.08, 0.13], [0.13, 0.08], [0.87, 0.08], [0.92, 0.13], [0.92, 0.34]], width: 0.055 },
  ],
  motion: { kind: 'shift', part: 'arrow', seconds: 2, y: -0.11 },
};
