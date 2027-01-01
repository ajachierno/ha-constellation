/**
 * The sphere drawn from the home itself: Home Assistant in the middle, a hub for
 * each integration or room near it, and the devices of each filling their own
 * part of the sphere, joined by short lines that lead back to the hub. A device
 * has the colour of the network it is on, and the devices of a mesh are joined
 * the way the mesh joins them.
 *
 * The cloud always has the same number of points, because the shapes need them.
 * A home with fewer devices gets spare points, which wait unseen on the ones
 * that show until a shape forms. A home with more shows the devices that have
 * the most entities.
 */
import { seeded } from './shapes/shape';

/**
 * A device: the number of its group, the place in the list of the device it is
 * reached through or -1, how many entities it has, and the network it is on.
 */
export type MapDevice = readonly [group: number, parent: number, entities: number, protocol?: number];
/**
 * `links` are pairs of devices of a mesh that hear each other. `names` has the name of each device and `groups`
 * that of each group, for a card that writes them beside the points.
 */
export type DeviceMap = {
  devices: readonly MapDevice[];
  links?: readonly (readonly [number, number])[];
  names?: readonly (string | null)[];
  groups?: readonly (string | null)[];
  /** Draw no lines but those between a device and what it is reached through, and those of `links`. */
  bare?: boolean;
};

/** What a point stands for when it is not a device: Home Assistant, or the hub that the smallest groups share. */
export const HOME = -1;
export const SHARED_HUB = -2;
/** The hub of a group, and back. */
export const hubOf = (group: number) => -3 - group;
export const groupOfHub = (named: number) => -3 - named;

/** The networks a device can be on, by the number the integration sends, and the colour of each. 0 is none of them. */
export const PROTOCOL_COLOURS: Readonly<Record<number, readonly [number, number, number]>> = {
  1: [255, 176, 64], // Zigbee
  2: [90, 160, 255], // Z-Wave
  3: [80, 220, 160], // Wi-Fi and Ethernet
  4: [170, 120, 255], // Bluetooth
  5: [255, 110, 170], // Thread and Matter
};

export type Layout = {
  /** x, y and z of every point of the cloud, in sphere radii. */
  positions: Float32Array;
  sizes: Float32Array;
  /** 1 for a point that stands for something, 0 for a spare one. */
  shown: Float32Array;
  /** Pairs of points joined by a line. */
  links: Uint16Array;
  /** Red, green and blue of every point that has a colour of its own, from 0 to 1. */
  tints: Float32Array;
  /** 1 for a point that has a colour of its own, 0 for one that takes the sphere's. */
  tinted: Float32Array;
  /** How many points stand for something: Home Assistant, the hubs and the devices. */
  nodes: number;
  /** What each of those stands for: the place of a device in the list, `HOME`, `SHARED_HUB` or `hubOf` a group. */
  named: Int32Array;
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
const DEEPEST = 6;
/** A device that this many are reached through, counting all the way down, has them spread through its group. */
const FAMILY = 5;
const WHOLE_FAMILY = 25;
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
const protocolOf = (device: MapDevice): number => {
  const protocol = whole(device[3]);
  return PROTOCOL_COLOURS[protocol] ? protocol : 0;
};

/** The networks the devices of a map are on, in the order of their numbers. */
export function protocolsOf(map: DeviceMap | null | undefined): number[] {
  if (!isDeviceMap(map)) return [];
  return [...new Set(map.devices.map(protocolOf))].filter((protocol) => protocol > 0).sort((a, b) => a - b);
}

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
  const bare = map.bare === true;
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
  // One of another group keeps its own place, and only a line goes to what it is reached through.
  const across: number[] = [];
  const parent = given.map((device, i) => {
    const p = whole(device[1]);
    if (!(p >= 0 && p < given.length && p !== i && kept[p] && kept[i])) return -1;
    if (groupOf[p] === groupOf[i]) return p;
    across.push(i, p);
    return -1;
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

  /** A device and all that are reached through it. */
  const family = new Map<number, number[]>();
  const familyOf = (i: number): number[] => {
    let all = family.get(i);
    if (!all) family.set(i, (all = [i, ...(children.get(i) ?? []).flatMap(familyOf)]));
    return all;
  };
  /** From 0 for a device with few reached through it to 1 for one with very many. */
  const wide = (i: number) => Math.min(1, Math.max(0, (familyOf(i).length - FAMILY) / (WHOLE_FAMILY - FAMILY)));

  // A hub for each group that has a device of its own, the largest first.
  const byGroup = new Map<number, number[]>();
  for (const i of roots) byGroup.set(groupOf[i]!, [...(byGroup.get(groupOf[i]!) ?? []), i]);
  const weigh = (list: number[]) => list.reduce((sum, i) => sum + familyOf(i).length, 0);
  let hubs = [...byGroup.entries()].sort((a, b) => weigh(b[1]) - weigh(a[1]) || a[0] - b[0]).map(([, list]) => list);
  // With very many groups the smallest share one hub.
  if (hubs.length > most) hubs = [...hubs.slice(0, most - 1), hubs.slice(most - 1).flat()];
  const total = weigh(roots);

  const caps = hubs.map((list) => Math.acos(1 - (2 * weigh(list)) / total) * 0.92);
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
  const tints = new Float32Array(count * 3);
  const tinted = new Float32Array(count);
  const links: number[] = [];
  const named = new Int32Array(count).fill(HOME);
  /** The point each device is drawn as. */
  const pointOf = new Int32Array(given.length).fill(-1);
  let nodes = 0;
  const add = (dir: V3, radius: number, size: number, from: number, protocol = 0): number => {
    positions.set([dir[0] * radius, dir[1] * radius, dir[2] * radius], nodes * 3);
    sizes[nodes] = size;
    shown[nodes] = 1;
    const colour = PROTOCOL_COLOURS[protocol];
    if (colour) {
      tints.set([colour[0] / 255, colour[1] / 255, colour[2] / 255], nodes * 3);
      tinted[nodes] = 1;
    }
    if (from >= 0) links.push(from, nodes);
    return nodes++;
  };
  const apart = (a: number, b: number) =>
    Math.hypot(positions[a * 3]! - positions[b * 3]!, positions[a * 3 + 1]! - positions[b * 3 + 1]!, positions[a * 3 + 2]! - positions[b * 3 + 2]!);
  const deviceSize = (i: number) => 0.7 + Math.min(1, Math.sqrt(entities[i]!) * 0.16);
  /** A device reached through another sits beside it, a little further out, and is joined to it. */
  const device = (i: number, dir: V3, radius: number, from: number): number => {
    const point = (pointOf[i] = add(dir, radius, deviceSize(i), from, protocolOf(given[i]!)));
    named[point] = i;
    return point;
  };
  /**
   * A device reached through another sits beside it, a little further out, and is joined to it.
   * Where very many are reached through one, as with the stick of a mesh, they spread through the group.
   */
  const follow = (i: number, dir: V3, radius: number, from: number, cap: number, random: () => number): void => {
    const own = children.get(i) ?? [];
    const spread = wide(i);
    own.forEach((child, j) => {
      const near = 0.05 + (0.05 + 0.03 * Math.sqrt(own.length)) * Math.sqrt((j + 0.5) / own.length);
      const theta = spread ? near * (1 - spread) + spread * cap * Math.sqrt(random()) : near;
      const beside = around(dir, theta, j * GOLDEN + 1);
      const out = Math.min(OUTERMOST, radius + CHILD_STEP + (spread ? spread * Math.max(0, 1 - radius - CHILD_STEP) * random() : 0));
      follow(child, beside, out, device(child, beside, out, from), cap, random);
    });
  };

  add([0, 0, 0], 0, 2.6, -1);
  hubs.forEach((list, h) => {
    const members = list.flatMap(familyOf);
    // A hub whose devices are all on one network has its colour.
    const first = protocolOf(given[members[0]!]!);
    const hub = add(
      dirs[h]!,
      HUB_RADIUS,
      1.5 + Math.min(1, Math.sqrt(members.length) * 0.08),
      bare ? -1 : 0,
      members.every((i) => protocolOf(given[i]!) === first) ? first : 0,
    );
    const group = groupOf[list[0]!]!;
    named[hub] = list.every((i) => groupOf[i] === group) ? hubOf(group) : SHARED_HUB;
    // Those that others are reached through go in the middle of the group, where there is room round them.
    const ordered = [...list].sort((a, b) => (children.get(b)?.length ?? 0) - (children.get(a)?.length ?? 0) || a - b);
    // The group fills its part of the sphere from near the middle to the outside, like a cloud and not a shell.
    // Scattered, so that no pattern shows, but the same way each time.
    const random = seeded(h + 1);
    const placed = ordered.map((i) => {
      // One that very many are reached through sits near the hub, with its group round it.
      const inward = 1 - 0.85 * wide(i);
      const dir = around(dirs[h]!, caps[h]! * Math.sqrt(random()) * inward, random() * 2 * Math.PI);
      const radius = INNERMOST + (1 - INNERMOST) * Math.pow(random(), 0.6) * inward;
      return { i, dir, radius, id: device(i, dir, radius, -1) };
    });
    // Each is joined to the nearest one that is closer to the hub, so every line is short and all lead back to it.
    const reached = [hub];
    for (const one of bare ? [] : [...placed].sort((a, b) => apart(a.id, hub) - apart(b.id, hub) || a.id - b.id)) {
      let nearest = hub;
      for (const other of reached) if (apart(one.id, other) < apart(one.id, nearest)) nearest = other;
      links.push(nearest, one.id);
      reached.push(one.id);
    }
    for (const one of placed) follow(one.i, one.dir, one.radius, one.id, caps[h]!, random);
  });

  // The lines of a mesh: to what a device of another group is reached through, and between those that hear each other.
  const drawn = new Set<number>();
  for (let i = 0; i < links.length; i += 2) drawn.add(Math.min(links[i]!, links[i + 1]!) * count + Math.max(links[i]!, links[i + 1]!));
  const heard = Array.isArray(map.links) ? map.links.slice(0, count * 2) : [];
  const extra = [...across, ...heard.flatMap((pair) => (Array.isArray(pair) ? [whole(pair[0]), whole(pair[1])] : []))];
  for (let i = 0; i + 1 < extra.length; i += 2) {
    const a = pointOf[extra[i]!] ?? -1;
    const b = pointOf[extra[i + 1]!] ?? -1;
    if (a < 0 || b < 0 || a === b) continue;
    const key = Math.min(a, b) * count + Math.max(a, b);
    if (drawn.has(key)) continue;
    drawn.add(key);
    links.push(a, b);
  }

  // In a small home each point is larger, so that a handful of them is still something to look at.
  const larger = Math.min(MOST_LARGER, Math.max(1, Math.sqrt(ROOMY / nodes)));
  for (let i = 0; i < nodes; i++) sizes[i]! *= larger;

  // The spare points wait on the ones that show, and come out of them when a shape forms.
  for (let i = nodes; i < count; i++) {
    const on = (i % nodes) * 3;
    positions.set([positions[on]!, positions[on + 1]!, positions[on + 2]!], i * 3);
    sizes[i] = 1;
  }
  return { positions, sizes, shown, links: Uint16Array.from(links), tints, tinted, nodes, named };
}
