import { describe, expect, it } from 'vitest';
import type { CallPhase } from '../src/callphase';
import { generatePoints, lookColour, neighbourEdges, stepColour, type Look, type RGB } from '../src/core';
import { PHASE_LABELS } from '../src/strings';
import { NARROW_PX, fitFor } from '../src/stage';

/** Repeatable stand-in for Math.random. */
function seeded(seed = 1) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

describe('sphere points', () => {
  const cloud = generatePoints(1100, seeded());
  const radii = Array.from({ length: 1100 }, (_, i) =>
    Math.hypot(cloud.positions[i * 3]!, cloud.positions[i * 3 + 1]!, cloud.positions[i * 3 + 2]!),
  );

  it('makes the number asked for, all inside the unit sphere', () => {
    expect(cloud.positions.length).toBe(3300);
    expect(cloud.sizes.length).toBe(1100);
    expect(cloud.phases.length).toBe(1100);
    expect(Math.max(...radii)).toBeLessThanOrEqual(1.000001);
  });

  it('is denser in the centre than in the outer part', () => {
    // The inner half-radius holds an eighth of the volume, so an even spread would put 12.5% there.
    const inner = radii.filter((r) => r < 0.5).length / radii.length;
    expect(inner).toBeGreaterThan(0.25);
  });
});

describe('sphere edges', () => {
  // Three points close together on a line, one far away.
  const positions = new Float32Array([0, 0, 0, 0.1, 0, 0, 0.15, 0, 0, 0.9, 0, 0]);

  it('links near neighbours once each and leaves distant points alone', () => {
    expect([...neighbourEdges(positions, 3, 0.03)]).toEqual([0, 1, 0, 2, 1, 2]);
  });

  it('keeps only the nearest k links per point', () => {
    expect([...neighbourEdges(positions, 1, 0.03)]).toEqual([0, 1, 1, 2]);
  });
});

describe('look colours', () => {
  const ACCENT: RGB = [90, 190, 255];

  it('has one for every phase of a call, and for idle and an error', () => {
    // Every phase is a look, which the type checker holds to.
    const phases: Look[] = Object.keys(PHASE_LABELS) as CallPhase[];
    for (const look of [...phases, 'idle', 'error'] as Look[]) {
      const colour = lookColour(look, ACCENT);
      expect(colour).toHaveLength(3);
      for (const part of colour) {
        expect(part).toBeGreaterThanOrEqual(0);
        expect(part).toBeLessThanOrEqual(255);
      }
    }
  });

  it('takes the accent while it is at work or speaking, and a muted one while idle', () => {
    for (const look of ['thinking', 'speaking', 'working'] as const) expect(lookColour(look, ACCENT)).toEqual(ACCENT);
    const idle = lookColour('idle', ACCENT);
    const spread = (c: RGB) => Math.max(...c) - Math.min(...c);
    expect(spread(idle)).toBeLessThan(spread(ACCENT) / 2);
    // Still leaning the same way.
    expect(idle[2]).toBeGreaterThan(idle[1]);
    expect(idle[1]).toBeGreaterThan(idle[0]);
  });

  it('keeps its own colours for what the user has to act on, whatever the accent', () => {
    for (const accent of [ACCENT, [255, 0, 0], [20, 200, 20]] as RGB[]) {
      expect(lookColour('connecting', accent)).toEqual([255, 170, 60]);
      const error = lookColour('error', accent);
      expect(error).toEqual(lookColour('error', ACCENT));
      expect(error[0]).toBeGreaterThan(200);
      expect(Math.max(error[1], error[2])).toBeLessThan(error[0] / 2);
      expect(lookColour('ready', accent)).toEqual([95, 235, 120]);
    }
  });

  it('takes a lighter accent while it listens, and never the red of its own', () => {
    const blue = lookColour('hearing', ACCENT);
    expect(blue).not.toEqual(lookColour('hearing', [20, 200, 20]));
    // Leaning the way of the accent, and not to be taken for the voice's own colour.
    expect(blue[2]).toBeGreaterThan(blue[1]);
    expect(blue[1]).toBeGreaterThan(blue[0]);
    for (const [i, part] of blue.entries()) expect(part).toBeGreaterThanOrEqual(ACCENT[i]!);
    expect(blue).not.toEqual(ACCENT);
  });

  it('fades to the new colour over about a second', () => {
    const run = (seconds: number, fps: number) => {
      let c: RGB = [0, 0, 0];
      for (let i = 0; i < Math.round(seconds * fps); i++) c = stepColour(c, [100, 200, 50], 1 / fps);
      return c[0];
    };
    expect(run(0.1, 60)).toBeLessThan(40);
    expect(run(1, 60)).toBeGreaterThan(90);
    expect(run(1, 60)).toBeLessThan(100);
    expect(run(1, 30)).toBeCloseTo(run(1, 60), 5);
  });
});

describe('fitting the canvas', () => {
  it('leaves room round the sphere for the widest scene, whichever way the canvas is long', () => {
    for (const [width, height] of [[300, 300], [600, 200], [200, 600]] as const) {
      const { radius, box } = fitFor(width, height);
      expect(radius * 1.5).toBeLessThan(Math.min(width, height) / 2);
      expect(radius).toBeGreaterThan(Math.min(width, height) / 4);
      expect([box.left, box.right, box.bottom, box.top].map((v) => v * radius)).toEqual(
        [-width / 2, width / 2, -height / 2, height / 2].map((v) => expect.closeTo(v, 6)),
      );
    }
  });

  it('draws smaller points in a small canvas, and fewer in a narrow one', () => {
    expect(fitFor(200, 200).dot).toBe(0.6);
    expect(fitFor(412, 412).dot).toBeLessThan(1);
    expect(fitFor(1200, 1200).dot).toBe(1);
    // The drifting points show more in a small card, and shrink less than the sphere's.
    expect(fitFor(1200, 1200).field).toBe(1);
    expect(fitFor(460, 230).field).toBe(1.7);
    expect(fitFor(700, 700).field).toBeCloseTo(260 / 224, 5);
    expect(fitFor(200, 200).fieldDot).toBe(0.9);
    expect(fitFor(NARROW_PX - 1, 900).sparse).toBe(true);
    expect(fitFor(NARROW_PX, 900).sparse).toBe(false);
  });
});
