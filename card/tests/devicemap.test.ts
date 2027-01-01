import { describe, expect, it } from 'vitest';
import { createConstellation } from '../src/constellation';
import { groupOfHub, HOME, hubOf, isDeviceMap, layoutMap, MOST_HUBS, PROTOCOL_COLOURS, protocolsOf, SHARED_HUB, type MapDevice } from '../src/devicemap';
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
    const radii = Array.from({ length: layout.nodes }, (_, i) => radius(layout.positions, i));
    expect(radii.filter((r) => Math.abs(r - 0.24) < 1e-5).length).toBe(3);
    // The devices fill the sphere from near the middle to the outside, and not only its surface.
    const devices = radii.filter((r) => r > 0.3);
    expect(devices.length).toBe(30);
    expect(Math.min(...devices)).toBeLessThan(0.6);
    expect(Math.max(...devices)).toBeGreaterThan(0.9);
    expect(Math.max(...devices)).toBeLessThanOrEqual(1);
    // One line for each hub and each device, and all of them lead back to Home Assistant.
    expect(layout.links.length).toBe((3 + 30) * 2);
    expect([...layout.links.slice(0, 2)]).toEqual([0, 1]);
    const from = new Map<number, number>();
    for (let i = 0; i < layout.links.length; i += 2) from.set(layout.links[i + 1]!, layout.links[i]!);
    for (let node = 1; node < layout.nodes; node++) {
      let at = node;
      for (let steps = 0; at !== 0; steps++) {
        expect(steps).toBeLessThan(layout.nodes);
        at = from.get(at)!;
      }
    }
    // A device is joined to one nearer the hub, so the lines are short.
    const lengths = Array.from({ length: layout.links.length / 2 }, (_, i) => {
      const [a, b] = [layout.links[i * 2]! * 3, layout.links[i * 2 + 1]! * 3];
      return Math.hypot(...[0, 1, 2].map((k) => layout.positions[a + k]! - layout.positions[b + k]!));
    });
    expect(lengths.reduce((sum, length) => sum + length, 0) / lengths.length).toBeLessThan(0.45);
    expect(Math.max(...layout.links)).toBe(layout.nodes - 1);
    // Few points, so each is larger than in a full home.
    const full = layoutMap({ devices: home(900, 3) }, COUNT)!;
    expect(layout.sizes[0]! / full.sizes[0]!).toBeCloseTo(2.2, 5);
  });

  it('joins a device to the one it is reached through, which is a little nearer the middle', () => {
    const layout = layoutMap({ devices: [[0, -1, 4], [0, 0, 1], [0, 0, 1]] }, COUNT)!;
    // Home Assistant, the hub, the bridge and its two devices.
    expect(layout.nodes).toBe(5);
    expect(radius(layout.positions, 3) - radius(layout.positions, 2)).toBeCloseTo(0.07, 5);
    expect([...layout.links]).toEqual([0, 1, 1, 2, 2, 3, 2, 4]);
  });

  const pairs = (links: Uint16Array) => Array.from({ length: links.length / 2 }, (_, i) => `${links[i * 2]}-${links[i * 2 + 1]}`);
  const tintOf = (layout: { tints: Float32Array; tinted: Float32Array }, i: number) =>
    layout.tinted[i] ? [...layout.tints.slice(i * 3, i * 3 + 3)].map((part) => Math.round(part * 255)) : null;

  it('gives each device the colour of its network, and a hub one when all its devices share it', () => {
    const layout = layoutMap({ devices: [[0, -1, 1, 1], [0, -1, 1, 1], [1, -1, 1, 2], [1, -1, 1, 0], [2, -1, 1, 99]] }, COUNT)!;
    // Home Assistant, then each hub followed by its devices.
    expect(layout.nodes).toBe(1 + 3 + 5);
    expect(tintOf(layout, 0)).toBeNull();
    expect(tintOf(layout, 1)).toEqual([...PROTOCOL_COLOURS[1]!]);
    expect(tintOf(layout, 2)).toEqual([...PROTOCOL_COLOURS[1]!]);
    expect(tintOf(layout, 3)).toEqual([...PROTOCOL_COLOURS[1]!]);
    // A hub of two networks keeps the colour of the sphere, as does a device on none that is known.
    expect(tintOf(layout, 4)).toBeNull();
    expect([tintOf(layout, 5), tintOf(layout, 6)]).toContainEqual([...PROTOCOL_COLOURS[2]!]);
    expect([tintOf(layout, 5), tintOf(layout, 6)]).toContainEqual(null);
    expect(tintOf(layout, 7)).toBeNull();
    expect(tintOf(layout, 8)).toBeNull();
    // The spare points have none.
    expect(layout.tinted.reduce((sum, value) => sum + value, 0)).toBe(4);
    expect(protocolsOf({ devices: [[0, -1, 1, 2], [0, -1, 1, 1], [0, -1, 1], [0, -1, 1, 99], [0, -1, 1, 2]] })).toEqual([1, 2]);
    expect(protocolsOf(null)).toEqual([]);
    expect(protocolsOf({ devices: 'all' } as never)).toEqual([]);
  });

  it('draws the lines of a mesh once each, and leaves out those that lead nowhere', () => {
    const devices: MapDevice[] = [[0, -1, 1, 1], [0, 0, 1, 1], [0, 0, 1, 1], [0, 1, 1, 1]];
    const plain = layoutMap({ devices }, COUNT)!;
    // A device reached through another comes right after it.
    expect(pairs(plain.links)).toEqual(['0-1', '1-2', '2-3', '3-4', '2-5']);
    const links = [[1, 2], [2, 1], [0, 1], [3, 0], [3, 3], [1, 40], [-1, 2], 'x', [1.5, 'y']] as never;
    const layout = layoutMap({ devices, links }, COUNT)!;
    // Between the two that hear each other, and from the last to the first. The rest is drawn already or is nothing.
    expect(pairs(layout.links)).toEqual([...pairs(plain.links), '3-5', '4-2']);
    expect([...layout.positions]).toEqual([...plain.positions]);
  });

  it('leaves a device in its own group and draws a line to what it is reached through in another', () => {
    const layout = layoutMap({ devices: [[0, -1, 1, 1], [1, 0, 1, 1], [1, 1, 1, 1]] }, COUNT)!;
    expect(layout.nodes).toBe(1 + 2 + 3);
    // Two hubs with a root each, and the third device beside the second.
    const first = pairs(layout.links);
    expect(first.filter((pair) => pair.startsWith('0-')).length).toBe(2);
    expect(first.length).toBe(2 + 3 + 1);
    const hubs = [1, 2, 3, 4, 5].filter((i) => Math.abs(radius(layout.positions, i) - 0.24) < 1e-5);
    expect(hubs.length).toBe(2);
  });

  it('spreads the devices of a mesh through their part of the sphere, round the one they are reached through', () => {
    // A stick with sixty devices behind it, a few of them behind each other, and another group beside it.
    const mesh: MapDevice[] = [[0, -1, 3, 1], ...Array.from({ length: 60 }, (_, i): MapDevice => [0, i < 50 ? 0 : i - 40, 2, 1])];
    const rest: MapDevice[] = Array.from({ length: 60 }, (): MapDevice => [1, -1, 2, 3]);
    const layout = layoutMap({ devices: [...mesh, ...rest] }, COUNT)!;
    expect(layout.nodes).toBe(1 + 2 + 121);
    const orange = Array.from({ length: layout.nodes }, (_, i) => i).filter(
      (i) => tintOf(layout, i)?.[0] === 255 && radius(layout.positions, i) > 0.25,
    );
    expect(orange.length).toBe(61);
    const radii = orange.map((i) => radius(layout.positions, i));
    // The stick is near the hub, and the rest reach from there to the outside.
    expect(Math.min(...radii)).toBeLessThan(0.5);
    expect(radii.filter((r) => r > 0.7).length).toBeGreaterThan(10);
    expect(radii.filter((r) => r < 0.7).length).toBeGreaterThan(10);
    expect(Math.max(...radii)).toBeLessThanOrEqual(1.06 + 1e-6);
    // Half the devices have about half the sphere: the two groups do not sit in each other.
    const centre = (list: number[]) => [0, 1, 2].map((k) => list.reduce((sum, i) => sum + layout.positions[i * 3 + k]!, 0) / list.length);
    const green = Array.from({ length: layout.nodes }, (_, i) => i).filter((i) => tintOf(layout, i)?.[0] === 80 && radius(layout.positions, i) > 0.25);
    const [a, b] = [centre(orange), centre(green)];
    expect(Math.hypot(a[0]! - b[0]!, a[1]! - b[1]!, a[2]! - b[2]!)).toBeGreaterThan(0.5);
    expect(finite(layout.positions)).toBe(true);
  });

  it('follows a route through several devices, and stops where one goes on too long or in a circle', () => {
    const chain = (length: number): MapDevice[] => Array.from({ length }, (_, i): MapDevice => [0, i - 1, 1, 2]);
    expect(pairs(layoutMap({ devices: chain(6) }, COUNT)!.links)).toEqual(['0-1', '1-2', '2-3', '3-4', '4-5', '5-6', '6-7']);
    const long = layoutMap({ devices: chain(40) }, COUNT)!;
    expect(long.nodes).toBe(42);
    expect(finite(long.positions)).toBe(true);
    const circle = layoutMap({ devices: [[0, 1, 1, 2], [0, 0, 1, 2]] }, COUNT)!;
    expect(circle.nodes).toBe(4);
    expect(finite(circle.positions)).toBe(true);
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

describe('what each point stands for', () => {
  it('is Home Assistant, the hub of a group, or a device, each once', () => {
    const layout = layoutMap({ devices: [[0, -1, 2], [0, 0, 2], [7, -1, 2]] }, COUNT)!;
    const named = [...layout.named.slice(0, layout.nodes)];
    expect(named[0]).toBe(HOME);
    expect([...named].sort((a, b) => a - b)).toEqual([hubOf(7), hubOf(0), HOME, 0, 1, 2]);
    expect(groupOfHub(hubOf(7))).toBe(7);
  });

  it('says so of the hub that the smallest groups share', () => {
    const layout = layoutMap({ devices: home(400, 60) }, COUNT)!;
    const named = [...layout.named.slice(0, layout.nodes)];
    expect(named.filter((what) => what === SHARED_HUB)).toHaveLength(1);
    expect(named.filter((what) => what <= hubOf(0))).toHaveLength(MOST_HUBS - 1);
    expect(new Set(named.filter((what) => what >= 0)).size).toBe(400);
  });
});

describe('a sphere of real paths only', () => {
  it('draws no line of its own: only to what a device is reached through, and those of a mesh', () => {
    const devices: MapDevice[] = [[0, -1, 2, 3], [0, 0, 2, 3], [0, 1, 2, 3], [0, -1, 2, 3], [1, -1, 2, 1], [1, -1, 2, 1]];
    const filled = layoutMap({ devices, links: [[4, 5]] }, COUNT)!;
    const bare = layoutMap({ devices, links: [[4, 5]], bare: true }, COUNT)!;
    expect(bare.nodes).toBe(filled.nodes);
    expect([...bare.positions]).toEqual([...filled.positions]);
    const point = (layout: typeof bare, device: number) => [...layout.named.slice(0, layout.nodes)].indexOf(device);
    const lines = (layout: typeof bare) =>
      Array.from({ length: layout.links.length / 2 }, (_, i) => [layout.links[i * 2]!, layout.links[i * 2 + 1]!].sort((a, b) => a - b).join('-')).sort();
    const join = (layout: typeof bare, a: number, b: number) => [point(layout, a), point(layout, b)].sort((x, y) => x - y).join('-');
    expect(lines(bare)).toEqual([join(bare, 0, 1), join(bare, 1, 2), join(bare, 4, 5)].sort());
    // With lines of its own, every point is joined to something.
    expect(filled.links.length / 2).toBeGreaterThanOrEqual(filled.nodes - 1);
  });
});
