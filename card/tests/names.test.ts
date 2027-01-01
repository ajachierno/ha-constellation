import { describe, expect, it } from 'vitest';
import type { Sight } from '../src/core';
import { hubOf, HOME, SHARED_HUB } from '../src/devicemap';
import { nameOf, pickLabels } from '../src/names';

const map = { devices: [[0, -1, 1], [0, -1, 1], [1, -1, 1]] as [number, number, number][], names: ['Lamp', '  ', 'x'.repeat(80)], groups: ['Kitchen', null] };
/** A sight of points given as x, y, how near and radius, with what each stands for. */
const sight = (points: [number, number, number, number, number][], zoom = 1, clear = 1): Sight => ({
  places: Float32Array.from(points.flatMap(([x, y, near, radius]) => [x, y, near, radius])),
  named: Int32Array.from(points.map((point) => point[4])),
  nodes: points.length,
  clear,
  zoom,
});
const wide = (text: string) => text.length * 6;

describe('the name of a point', () => {
  it('is that of the device or the group, cut where it is long', () => {
    expect(nameOf(map, 0)).toBe('Lamp');
    expect(nameOf(map, HOME)).toBe('Home Assistant');
    expect(nameOf(map, hubOf(0))).toBe('Kitchen');
    expect(nameOf(map, SHARED_HUB)).toBe('Smaller groups');
    expect(nameOf(map, 2)).toHaveLength(30);
    expect(nameOf(map, 2).endsWith('…')).toBe(true);
  });

  it('is nothing where there is none', () => {
    for (const named of [1, 9, hubOf(1), hubOf(9)]) expect(nameOf(map, named)).toBe('');
    expect(nameOf(null, 0)).toBe('');
    expect(nameOf({ devices: [[0, -1, 1]] }, 0)).toBe('');
  });
});

describe('the names that are written', () => {
  it('go beside their points, the hubs first, and not over each other', () => {
    const labels = pickLabels(
      sight([
        [200, 100, 0.9, 3, 0],
        [202, 102, 0.9, 6, hubOf(0)],
        [200, 300, 0.9, 3, 0],
      ]),
      map,
      400,
      400,
      wide,
    );
    // The hub lies on the first lamp, so that one goes without a name.
    expect(labels.map((label) => [label.text, label.hub])).toEqual([
      ['Kitchen', true],
      ['Lamp', false],
    ]);
    expect(labels[0]!.x).toBe(202 + 6 + 4);
    expect(labels[1]!.y).toBe(300);
  });

  it('leave out what is at the back, off the card or has no name, and go left at the right edge', () => {
    const labels = pickLabels(
      sight([
        [100, 100, 0.1, 3, 0],
        [-20, 100, 0.9, 3, 0],
        [100, 900, 0.9, 3, 0],
        [100, 200, 0.9, 3, 1],
        [390, 300, 0.9, 3, 0],
      ]),
      map,
      400,
      400,
      wide,
    );
    expect(labels).toHaveLength(1);
    expect(labels[0]!.x).toBe(390 - 7 - wide('Lamp'));
  });

  it('are few at no zoom and more further in, and fade with the sphere', () => {
    const many = Array.from({ length: 300 }, (_, i): [number, number, number, number, number] => [20 + (i % 10) * 90, 12 + Math.floor(i / 10) * 19, 0.9, 3, 0]);
    expect(pickLabels(sight(many), map, 1000, 600, wide)).toHaveLength(14);
    expect(pickLabels(sight(many, 2), map, 1000, 600, wide)).toHaveLength(48);
    expect(pickLabels(sight(many, 9), map, 1000, 600, wide)).toHaveLength(110);
    expect(pickLabels(sight(many, 1, 0.5), map, 1000, 600, wide)[0]!.alpha).toBeCloseTo(0.5, 5);
  });
});
