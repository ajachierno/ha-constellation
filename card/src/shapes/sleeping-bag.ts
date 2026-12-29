import type { Piece, Shape, XY } from './shape';

const TILT = (42 * Math.PI) / 180;
/** A place on the bag: `along` it from the middle to the hood, and `across` to its upper side. */
const on = (along: number, across: number): XY => [
  0.5 + along * Math.cos(TILT) - across * Math.sin(TILT),
  0.46 + along * Math.sin(TILT) + across * Math.cos(TILT),
];
const HEAD = 0.36;
/** Part of a circle on the bag, between two angles in degrees. */
const bend = (along: number, across: number, radius: number, from: number, to: number): XY[] =>
  Array.from({ length: 19 }, (_, i): XY => {
    const a = ((from + ((to - from) * i) / 18) * Math.PI) / 180;
    return on(along + radius * Math.cos(a), across + radius * Math.sin(a));
  });
/** A seam across the bag, `half` its width there. */
const seam = (along: number, half: number): Piece => ({
  line: [-1, -0.5, 0, 0.5, 1].map((s): XY => on(along - 0.04 * (1 - s * s), s * half)),
  width: 0.026,
});
const zed = (x: number, y: number, size: number, part: string): Piece => ({
  line: [[x, y + size], [x + size, y + size], [x, y], [x + size, y]],
  width: 0.032,
  part,
});

export const sleepingBag: Shape = {
  id: 'sleeping-bag',
  label: 'Sleeping bag',
  family: 'travel',
  keywords: ['sleeping bag', 'sleeping bags', 'sleep sack', 'sleep sacks', 'bedroll', 'bedrolls', 'sleepover', 'sleepovers', 'slumber party'],
  outline: [
    // The bag: round at the hood, wide at the shoulders, narrow at the feet.
    { line: [...bend(HEAD, 0, 0.18, -80, 80), on(0.2, 0.205), on(0.05, 0.2), ...bend(-0.46, 0, 0.115, 100, 260), on(0.05, -0.2), on(0.2, -0.205), on(HEAD + 0.031, -0.177)], width: 0.046 },
    // The sleeper's head.
    { line: bend(HEAD + 0.01, 0, 0.11, 0, 360), width: 0.034 },
    { line: bend(HEAD + 0.02, 0.045, 0.024, 90, 270), width: 0.022 },
    { line: bend(HEAD + 0.02, -0.045, 0.024, 90, 270), width: 0.022 },
    // The quilting, and the zip.
    seam(0.17, 0.205),
    seam(0.0, 0.19),
    seam(-0.16, 0.165),
    seam(-0.32, 0.135),
    { line: [on(0.13, 0.08), on(-0.3, 0.06)], width: 0.03 },
    // Fast asleep.
    zed(0.32, 0.73, 0.09, 'zed1'),
    zed(0.15, 0.83, 0.13, 'zed2'),
  ],
  motion: [
    { kind: 'pulse', seconds: 4, amount: 0.02 },
    { kind: 'signal', parts: ['zed1', 'zed2'], seconds: 2.8, low: 0.3 },
  ],
};
