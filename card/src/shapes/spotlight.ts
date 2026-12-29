import type { Shape, XY } from './shape';

/** The lamp points down to the right. A place on it, along from its pivot and off to the side of its axis. */
const TURN = (-52 * Math.PI) / 180;
const on = (along: number, off: number): XY => [0.25 + along * Math.cos(TURN) - off * Math.sin(TURN), 0.76 + along * Math.sin(TURN) + off * Math.cos(TURN)];

export const spotlight: Shape = {
  id: 'spotlight',
  label: 'Spotlight',
  family: 'home',
  keywords: ['spotlight', 'spotlights', 'spot light', 'spot lights', 'track light', 'track lights', 'track lighting', 'stage light', 'stage lights', 'stage lighting'],
  // Of a person or a subject, and a computer's search.
  except: ['in the spotlight', 'into the spotlight', 'puts a spotlight on', 'shines a spotlight on','spotlight search', 'under the spotlight'],
  outline: [
    // The rail it hangs from, and its arm.
    { line: [[0.03, 0.97], [0.5, 0.97]], width: 0.04 },
    { line: [[0.25, 0.97], [0.25, 0.76]], width: 0.042 },
    // The lamp.
    { line: [on(-0.13, -0.09), on(-0.13, 0.09), on(0.12, 0.13), on(0.12, -0.13), on(-0.13, -0.09)], width: 0.046 },
    // The beam, and the pool of light where it lands.
    { line: [on(0.18, 0.13), [0.95, 0.15]], width: 0.034, part: 'beam' },
    { line: [on(0.18, -0.13), [0.35, 0.11]], width: 0.034, part: 'beam' },
    { arc: [0.65, 0.12, 0.31, 0, 360], ry: 0.09, width: 0.036, weight: 1.2, part: 'beam' },
  ],
  motion: [
    { kind: 'rock', seconds: 5, degrees: 4 },
    { kind: 'signal', parts: ['beam'], seconds: 3, low: 0.3 },
  ],
};
