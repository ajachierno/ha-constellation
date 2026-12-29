import { disc } from './draw';
import type { Shape } from './shape';

export const spam: Shape = {
  id: 'spam',
  label: 'Spam mail',
  family: 'mail',
  keywords: ['spam', 'spam folder', 'spam email', 'spam emails', 'junk mail', 'junk email', 'junk folder', 'phishing', 'scam email'],
  except: ['can of spam', 'spam musubi', 'fried spam', 'spam and eggs'],
  outline: [
    // The envelope stops short of the warning sign in front of it.
    { line: [[0.49, 0.27], [0.02, 0.27], [0.02, 0.91], [0.92, 0.91], [0.92, 0.42]], width: 0.042 },
    { line: [[0.02, 0.91], [0.47, 0.58], [0.92, 0.91]], width: 0.036 },
    { line: [[0.73, 0.55], [0.48, 0.08], [0.98, 0.08], [0.73, 0.55]], width: 0.042, part: 'sign' },
    { line: [[0.73, 0.4], [0.73, 0.25]], width: 0.042, weight: 1.4, part: 'sign' },
    { fill: disc(0.73, 0.165, 0.025), weight: 2, part: 'sign' },
  ],
  motion: { kind: 'signal', parts: ['sign'], seconds: 1.8, low: 0.25 },
};
