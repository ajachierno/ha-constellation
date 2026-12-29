import { describe, expect, it } from 'vitest';
import { createConstellation } from '../src/constellation';
import { isDeviceMap, layoutMap, MOST_HUBS, type MapDevice } from '../src/devicemap';
import { SHAPES } from '../src/shapes/index';

const COUNT = 1100;
const home = (devices: number, groups: number): MapDevice[] =>
  Array.from({ length: devices }, (_, i) => [i % groups, -1, 1 + (i % 7)]);
const finite = (values: Float32Array) => values.every((value) => Number.isFinite(value));
const radius = (positions: Float32Array, i: number) => Math.hypot(positions[i * 3]!, positions[i * 3 + 1]!, positions[i * 3 + 2]!);

describe('the sphere drawn from the home', () => {
  it('has Home Assistant in the middle, a hub for each group and the devices on the outside', () => {
    const layout = layoutMap({ devices: home(30, 3) }, COUNT)!;
    expect(layout.nodes).toBe(1 + 3 + 30);
    expect(radius(layout.positions, 0)).toBe(0);
    const radii = Array.from({ length: layout.nodes }, (_, i) => radius(layout.positions, i).toFixed(2));
    expect(radii.filter((r) => r === '0.42').length).toBe(3);
    expect(radii.filter((r) => r === '1.00').length).toBe(30);
    // A line from Home Assistant to each hub, and from a hub to each device.
    expect(layout.links.length).toBe((3 + 30) * 2);
    expect([...layout.links.slice(0, 2)]).toEqual([0, 1]);
    expect(Math.max(...layout.links)).toBe(layout.nodes - 1);
    // Few points, so each is larger than in a full home.
    const full = layoutMap({ devices: home(900, 3) }, COUNT)!;
    expect(layout.sizes[0]! / full.sizes[0]!).toBeCloseTo(2.2, 5);
  });

  it('joins a device to the one it is reached through, a little further in', () => {
    const layout = layoutMap({ devices: [[0, -1, 4], [0, 0, 1], [0, 0, 1]] }, COUNT)!;
    // Home Assistant, the hub, the bridge and its two devices.
    expect(layout.nodes).toBe(5);
    expect(radius(layout.positions, 2)).toBeCloseTo(0.8, 5);
    expect([...layout.links]).toEqual([0, 1, 1, 2, 2, 3, 2, 4]);
  });

  it.each([1, 2, 3, 40, 1099, 1100, 5000])('always fills the cloud, with %i devices', (devices) => {
    const layout = layoutMap({ devices: home(devices, 9) }, COUNT)!;
    expect(layout.positions.length).toBe(COUNT * 3);
    expect(finite(layout.positions) && finite(layout.sizes)).toBe(true);
    expect(layout.nodes).toBeLessThanOrEqual(COUNT);
    expect(layout.nodes).toBe(Math.min(COUNT, 1 + Math.min(9, devices) + devices));
    expect(layout.shown.reduce((sum, value) => sum + value, 0)).toBe(layout.nodes);
    for (let i = 0; i < COUNT; i++) expect(radius(layout.positions, i)).toBeLessThan(1.2);
    for (const end of layout.links) expect(end).toBeLessThan(layout.nodes);
  });

  it('keeps the devices with the most entities when there are too many', () => {
    const devices: MapDevice[] = Array.from({ length: 3000 }, (_, i) => [0, -1, i]);
    const layout = layoutMap({ devices }, COUNT)!;
    expect(layout.nodes).toBe(COUNT);
    // The smallest dot left is larger than that of a device with nothing.
    expect(Math.min(...layout.sizes.slice(2, COUNT))).toBeGreaterThan(0.5);
  });

  it('lets the smallest groups share a hub when there are very many', () => {
    const layout = layoutMap({ devices: home(400, 200) }, COUNT)!;
    expect(layout.nodes).toBe(1 + MOST_HUBS + 400);
  });

  it('puts the spare points on the ones that show', () => {
    const layout = layoutMap({ devices: [[0, -1, 1]] }, COUNT)!;
    expect(layout.nodes).toBe(3);
    for (let i = 3; i < COUNT; i++) {
      expect(layout.shown[i]).toBe(0);
      expect([...layout.positions.slice(i * 3, i * 3 + 3)]).toEqual([...layout.positions.slice((i % 3) * 3, (i % 3) * 3 + 3)]);
    }
  });

  it('is the same each time', () => {
    const devices = home(500, 12);
    expect(layoutMap({ devices }, COUNT)).toEqual(layoutMap({ devices }, COUNT));
  });

  it('makes something of a list that makes no sense', () => {
    const odd = [
      [0, 1, 1],
      [0, 0, 1],
      [-4, 2, Number.NaN],
      ['a', 99, -3],
      [],
      [1e9, -1, Infinity],
    ] as unknown as MapDevice[];
    const layout = layoutMap({ devices: odd }, COUNT)!;
    expect(finite(layout.positions) && finite(layout.sizes)).toBe(true);
    expect(layout.nodes).toBeLessThanOrEqual(COUNT);
    expect(layoutMap({ devices: [] }, COUNT)).toBeNull();
    expect(layoutMap({ devices: home(5, 1) }, 2)).toBeNull();
    expect(isDeviceMap(null)).toBe(false);
    expect(isDeviceMap({ devices: [] })).toBe(false);
    expect(isDeviceMap({ devices: 'all' })).toBe(false);
    expect(isDeviceMap({ devices: [[0, -1, 1]] })).toBe(true);
  });
});

describe('shapes from a home of any size', () => {
  it.each([1, 2, 60, 5000])('form in full and go back, with %i devices', (devices) => {
    const layout = layoutMap({ devices: home(devices, 5) }, COUNT)!;
    const cloud = createConstellation(layout.positions, SHAPES);
    const plain = createConstellation(new Float32Array(COUNT * 3).map((_, i) => Math.sin(i * 12.9898) * 0.6), SHAPES);
    for (const each of [cloud, plain]) {
      each.setSpeaking(true);
      each.cue('house', true);
      for (let t = 0; t < 3; t += 0.016) each.step(0.016, 0.1);
    }
    expect(cloud.phase).toBe('holding');
    expect(finite(cloud.positions)).toBe(true);
    // The same picture as from points that stand for nothing: every place of the shape is taken.
    const taken = (positions: Float32Array) =>
      Array.from({ length: COUNT }, (_, i) => `${positions[i * 3]!.toFixed(3)},${positions[i * 3 + 1]!.toFixed(3)}`).sort();
    expect(taken(cloud.positions)).toEqual(taken(plain.positions));
    cloud.setSpeaking(false);
    cloud.end();
    for (let t = 0; t < 6; t += 0.016) cloud.step(0.016, 0.1);
    expect(cloud.resting).toBe(true);
    expect([...cloud.positions]).toEqual([...layout.positions]);
  });

  it('takes other places for the sphere at once when at rest, and after the shape when not', () => {
    const a = layoutMap({ devices: home(10, 2) }, COUNT)!;
    const b = layoutMap({ devices: home(300, 4) }, COUNT)!;
    const cloud = createConstellation(a.positions, SHAPES);
    cloud.setHomes(b.positions);
    expect([...cloud.positions]).toEqual([...b.positions]);
    cloud.setSpeaking(true);
    cloud.cue('house', true);
    for (let t = 0; t < 3; t += 0.016) cloud.step(0.016, 0.1);
    const shape = [...cloud.positions];
    cloud.setHomes(a.positions);
    expect([...cloud.positions]).toEqual(shape);
    cloud.setSpeaking(false);
    cloud.end();
    for (let t = 0; t < 6; t += 0.016) cloud.step(0.016, 0.1);
    expect([...cloud.positions]).toEqual([...a.positions]);
  });
});
