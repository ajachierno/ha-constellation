/**
 * The sphere drawn from the home itself: Home Assistant in the middle, a hub for
 * each integration or room near it, and the devices of each filling their own
 * part of the sphere, joined by short lines that lead back to the hub.
 *
 * The cloud always has the same number of points, because the shapes need them.
 * A home with fewer devices gets spare points, which wait unseen on the ones
 * that show until a shape forms. A home with more shows the devices that have
 * the most entities.
 */
import { seeded } from './shapes/shape';

/** A device: the number of its group, the place in the list of the device it is reached through or -1, and how many entities it has. */
export type MapDevice = readonly [group: number, parent: number, entities: number];
export type DeviceMap = { devices: readonly MapDevice[] };

export type Layout = {
  /** x, y and z of every point of the cloud, in sphere radii. */
  positions: Float32Array;
  sizes: Float32Array;
  /** 1 for a point that stands for something, 0 for a spare one. */
  shown: Float32Array;
  /** Pairs of points joined by a line. */
  links: Uint16Array;
  /** How many points stand for something: Home Assistant, the hubs and the devices. */
  nodes: number;
};

/** More groups than this share the last hub. */
export const MOST_HUBS = 48;
/** How far out the hubs are, and where the devices of a group begin and end. */
const HUB_RADIUS = 0.24;
const INNERMOST = 0.32;
const OUTERMOST = 1.06;
/** How much further out a device is than the one it is reached through. */
const CHILD_STEP = 0.07;
/** How deep a chain of devices reached through each other may go. */
const DEEPEST = 3;
/** With fewer points than this to show, each is drawn larger, up to this many times. */
const ROOMY = 200;
const MOST_LARGER = 2.2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

type V3 = [number, number, number];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** The direction `theta` away from `axis`, `phi` round it. */
function around(axis: V3, theta: number, phi: number): V3 {
  const u = unit(cross(axis, Math.abs(axis[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));
  const v = cross(axis, u);
  const s = Math.sin(theta);
  const c = Math.cos(theta);
  const at = (k: 0 | 1 | 2) => c * axis[k] + s * (Math.cos(phi) * u[k] + Math.sin(phi) * v[k]);
  return unit([at(0), at(1), at(2)]);
}

const whole = (value: unknown): number => (typeof value === 'number' && Number.isFinite(value) ? Math.floor(value) : -1);

/** Whether this is a map that can be drawn. Anything else leaves the sphere as it is without one. */
export function isDeviceMap(value: unknown): value is DeviceMap {
  const devices = (value as DeviceMap | null)?.devices;
  return Array.isArray(devices) && devices.length > 0 && devices.every((device) => Array.isArray(device));
}

/**
 * Where each of `count` points goes. Null when there is nothing to draw or no
 * room to draw it in. Whatever the list holds, the answer is the same each time
 * and every number in it is finite.
 */
export function layoutMap(map: DeviceMap, count: number): Layout | null {
  const given = map.devices;
  if (!given.length || count < 3) return null;
  const entities = given.map((device) => Math.max(0, whole(device[2])));
  const groupOf = given.map((device) => Math.max(0, whole(device[0])));

  // The most that fit beside Home Assistant and the hubs: those with the most entities.
  const most = Math.min(new Set(groupOf).size, MOST_HUBS, count - 2);
  const room = count - 1 - most;
  const kept = new Uint8Array(given.length).fill(1);
  if (given.length > room) {
    kept.fill(0);
    const ranked = given.map((_, i) => i).sort((a, b) => entities[b]! - entities[a]! || a - b);
    for (const i of ranked.slice(0, room)) kept[i] = 1;
  }

  // What each is reached through, if that is drawn too and the chain neither loops nor goes too deep.
  const parent = given.map((device, i) => {
    const p = whole(device[1]);
    return p >= 0 && p < given.length && p !== i && kept[p] ? p : -1;
  });
  const depthOf = (i: number): number => {
    let depth = 0;
    for (let at = i; parent[at]! >= 0; at = parent[at]!) if (++depth > DEEPEST) return -1;
    return depth;
  };
  for (let i = 0; i < given.length; i++) if (depthOf(i) < 0) parent[i] = -1;
  const children = new Map<number, number[]>();
  const roots: number[] = [];
  for (let i = 0; i < given.length; i++) {
    if (!kept[i]) continue;
    if (parent[i]! < 0) roots.push(i);
    else children.set(parent[i]!, [...(children.get(parent[i]!) ?? []), i]);
  }

  // A hub for each group that has a device of its own, the largest first.
  const byGroup = new Map<number, number[]>();
  for (const i of roots) byGroup.set(groupOf[i]!, [...(byGroup.get(groupOf[i]!) ?? []), i]);
  let hubs = [...byGroup.entries()].sort((a, b) => b[1].length - a[1].length || a[0] - b[0]).map(([, list]) => list);
  // With very many groups the smallest share one hub.
  if (hubs.length > most) hubs = [...hubs.slice(0, most - 1), hubs.slice(most - 1).flat()];
  const total = roots.length;

  const caps = hubs.map((list) => Math.acos(1 - (2 * list.length) / total) * 0.92);
  const dirs = hubs.map((_, i): V3 => {
    const y = 1 - (2 * (i + 0.5)) / hubs.length;
    const r = Math.sqrt(1 - y * y);
    return [r * Math.cos(i * GOLDEN), y, r * Math.sin(i * GOLDEN)];
  });
  // Hubs with many devices push their neighbours away, so that each has its own part of the sphere.
  for (let round = 0; round < 200; round++) {
    for (let i = 0; i < hubs.length; i++) {
      for (let j = i + 1; j < hubs.length; j++) {
        const a = dirs[i]!;
        const b = dirs[j]!;
        const angle = Math.acos(Math.max(-1, Math.min(1, dot(a, b))));
        const want = (caps[i]! + caps[j]!) * 0.85;
        if (angle >= want) continue;
        const push = (want - angle) * 0.08;
        const share = caps[j]! / (caps[i]! + caps[j]!);
        const away = unit([a[0] - b[0], a[1] - b[1], a[2] - b[2]]);
        dirs[i] = unit([a[0] + away[0] * push * share, a[1] + away[1] * push * share, a[2] + away[2] * push * share]);
        dirs[j] = unit([
          b[0] - away[0] * push * (1 - share),
          b[1] - away[1] * push * (1 - share),
          b[2] - away[2] * push * (1 - share),
        ]);
      }
    }
  }

  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const shown = new Float32Array(count);
  const links: number[] = [];
  let nodes = 0;
  const add = (dir: V3, radius: number, size: number, from: number): number => {
    positions.set([dir[0] * radius, dir[1] * radius, dir[2] * radius], nodes * 3);
    sizes[nodes] = size;
    shown[nodes] = 1;
    if (from >= 0) links.push(from, nodes);
    return nodes++;
  };
  const apart = (a: number, b: number) =>
    Math.hypot(positions[a * 3]! - positions[b * 3]!, positions[a * 3 + 1]! - positions[b * 3 + 1]!, positions[a * 3 + 2]! - positions[b * 3 + 2]!);
  const deviceSize = (i: number) => 0.7 + Math.min(1, Math.sqrt(entities[i]!) * 0.16);
  /** A device reached through another sits beside it, a little further out, and is joined to it. */
  const follow = (i: number, dir: V3, radius: number, from: number): void => {
    const own = children.get(i) ?? [];
    own.forEach((child, j) => {
      const theta = 0.05 + (0.05 + 0.03 * Math.sqrt(own.length)) * Math.sqrt((j + 0.5) / own.length);
      const beside = around(dir, theta, j * GOLDEN + 1);
      const out = Math.min(OUTERMOST, radius + CHILD_STEP);
      follow(child, beside, out, add(beside, out, deviceSize(child), from));
    });
  };

  add([0, 0, 0], 0, 2.6, -1);
  hubs.forEach((list, h) => {
    const hub = add(dirs[h]!, HUB_RADIUS, 1.5 + Math.min(1, Math.sqrt(list.length) * 0.08), 0);
    // Those that others are reached through go in the middle of the group, where there is room round them.
    const ordered = [...list].sort((a, b) => (children.get(b)?.length ?? 0) - (children.get(a)?.length ?? 0) || a - b);
    // The group fills its part of the sphere from near the middle to the outside, like a cloud and not a shell.
    // Scattered, so that no pattern shows, but the same way each time.
    const random = seeded(h + 1);
    const placed = ordered.map((i) => {
      const dir = around(dirs[h]!, caps[h]! * Math.sqrt(random()), random() * 2 * Math.PI);
      const radius = INNERMOST + (1 - INNERMOST) * Math.pow(random(), 0.6);
      return { i, dir, radius, id: add(dir, radius, deviceSize(i), -1) };
    });
    // Each is joined to the nearest one that is closer to the hub, so every line is short and all lead back to it.
    const reached = [hub];
    for (const device of [...placed].sort((a, b) => apart(a.id, hub) - apart(b.id, hub) || a.id - b.id)) {
      let nearest = hub;
      for (const other of reached) if (apart(device.id, other) < apart(device.id, nearest)) nearest = other;
      links.push(nearest, device.id);
      reached.push(device.id);
    }
    for (const device of placed) follow(device.i, device.dir, device.radius, device.id);
  });

  // In a small home each point is larger, so that a handful of them is still something to look at.
  const larger = Math.min(MOST_LARGER, Math.max(1, Math.sqrt(ROOMY / nodes)));
  for (let i = 0; i < nodes; i++) sizes[i]! *= larger;

  // The spare points wait on the ones that show, and come out of them when a shape forms.
  for (let i = nodes; i < count; i++) {
    const on = (i % nodes) * 3;
    positions.set([positions[on]!, positions[on + 1]!, positions[on + 2]!], i * 3);
    sizes[i] = 1;
  }
  return { positions, sizes, shown, links: Uint16Array.from(links), nodes };
}
