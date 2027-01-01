/** The sphere's drawing loop, with a pretend renderer that keeps what it was given. */
import type * as Three from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

let scene: Three.Scene;
let camera: Three.PerspectiveCamera;
let renders = 0;
/** What the renderer was told, in order. */
let told: string[] = [];
let broken = false;
let size: [number, number] = [0, 0];
vi.mock('three', async (load) => ({
  ...(await load<typeof Three>()),
  WebGLRenderer: class {
    constructor() {
      if (broken) throw new Error('Error creating WebGL context.');
    }
    setPixelRatio(): void {}
    setSize(width: number, height: number, style: boolean): void {
      expect(style).toBe(false);
      size = [width, height];
    }
    render(drawn: Three.Scene, through: Three.PerspectiveCamera): void {
      scene = drawn;
      camera = through;
      renders += 1;
    }
    dispose(): void {
      told.push('dispose');
    }
    forceContextLoss(): void {
      told.push('lose context');
    }
  },
}));
const { createOrb } = await import('../src/core');
const { AFTER_WORD_S } = await import('../src/sequence');

type Orb = ReturnType<typeof createOrb>;
const ACCENT = [90, 190, 255] as [number, number, number];

let now = 0;
let frames: Map<number, (at: number) => void>;
let listeners: Map<string, Set<() => void>>;
let page: { hidden: boolean; addEventListener: unknown; removeEventListener: unknown };
let orb: Orb;

function run(ms: number, frame = 16): void {
  for (const end = now + ms; now < end; ) {
    now += frame;
    const due = [...frames.values()];
    frames.clear();
    for (const f of due) f(now);
  }
}
const make = (opts: Partial<Parameters<typeof createOrb>[1]> = {}, [clientWidth, clientHeight] = [900, 900]): Orb =>
  createOrb({ clientWidth, clientHeight } as HTMLCanvasElement, { accent: ACCENT, reducedMotion: false, shapes: true, ...opts });
const hide = (hidden: boolean) => {
  page.hidden = hidden;
  for (const listener of listeners.get('visibilitychange') ?? []) listener();
};
const group = () => scene.children[0] as Three.Group;
const lines = () => group().children[0] as Three.LineSegments<Three.BufferGeometry, Three.ShaderMaterial>;
const points = () => lines().geometry.getAttribute('position') as Three.BufferAttribute;
const uniform = (name: string) => lines().material.uniforms[name]!.value;
const field = () => scene.children[1] as Three.Points<Three.BufferGeometry, Three.ShaderMaterial>;

beforeEach(() => {
  now = 1000;
  frames = new Map();
  listeners = new Map();
  told = [];
  renders = 0;
  broken = false;
  let id = 0;
  vi.spyOn(performance, 'now').mockImplementation(() => now);
  vi.stubGlobal('window', { devicePixelRatio: 1 });
  page = {
    hidden: false,
    addEventListener: (type: string, listener: () => void) => void listeners.set(type, (listeners.get(type) ?? new Set()).add(listener)),
    removeEventListener: (type: string, listener: () => void) => void listeners.get(type)?.delete(listener),
  };
  vi.stubGlobal('document', page);
  vi.stubGlobal('requestAnimationFrame', (f: (at: number) => void) => (frames.set(++id, f), id));
  vi.stubGlobal('cancelAnimationFrame', (which: number) => frames.delete(which));
  orb = make();
});
afterEach(() => {
  orb.dispose();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('shapes', () => {
  it('are drawn facing the viewer, with their own lines and tint, then give way to the sphere', () => {
    run(5000);
    const sphereLines = lines().geometry.index;
    const { version } = points();
    run(500);
    expect(points().version).toBe(version);
    orb.showShape('warning');
    run(2500);
    expect(points().version).toBeGreaterThan(version);
    expect(Math.cos(group().rotation.y)).toBeCloseTo(1, 5);
    expect(group().rotation.x).toBeCloseTo(0, 5);
    expect(lines().geometry.index).not.toBe(sphereLines);
    expect(uniform('colour').x).toBeGreaterThan(0.95);
    orb.showShape(null);
    run(4000);
    expect(lines().geometry.index).toBe(sphereLines);
    expect(group().rotation.x).toBeCloseTo(0.32, 5);
    expect(uniform('colour').x).toBeLessThan(0.6);
  });

  it('leave by themselves, and stay for as long as the voice is heard', () => {
    orb.showShape('house');
    run(8000);
    expect(group().rotation.x).toBeCloseTo(0.32, 5);
    orb.setLook('speaking');
    orb.showShape('lock');
    run(10_000);
    expect(group().rotation.x).toBeCloseTo(0, 5);
    orb.setLook('ready');
    run(4000);
    expect(group().rotation.x).toBeCloseTo(0.32, 5);
  });

  it('are forgotten if they were waiting when the user cuts in', () => {
    orb.setLook('speaking');
    orb.showShape('house');
    run(500);
    orb.showShape('warning');
    orb.setLook('hearing');
    run(3500);
    orb.setLook('speaking');
    // The warning would have tinted the cloud.
    expect(uniform('colour').x - uniform('colour').z).toBeLessThan(0.6);
  });

  it('are left alone when turned off, and when the id is not known', () => {
    orb.dispose();
    orb = make({ shapes: false });
    orb.showShape('warning');
    run(3000);
    expect(group().rotation.x).toBeCloseTo(0.32, 5);
    orb.dispose();
    orb = make();
    orb.showShape('no such shape');
    run(3000);
    expect(group().rotation.x).toBeCloseTo(0.32, 5);
  });
});

describe('the sphere drawn from the home', () => {
  const attribute = (name: string) => (group().children[1] as Three.Points).geometry.getAttribute(name) as Three.BufferAttribute;
  const pointUniform = (name: string) => (group().children[1] as Three.Points<Three.BufferGeometry, Three.ShaderMaterial>).material.uniforms[name]!.value;
  const home = (devices: number) => ({ devices: Array.from({ length: devices }, (_, i) => [i % 3, -1, 2] as const) });
  const shownPoints = () => (attribute('shown').array as Float32Array).reduce((sum, value) => sum + value, 0);

  it('goes dark, changes and comes back, and shows only the points that stand for something', () => {
    run(1000);
    const random = lines().geometry.index;
    expect(shownPoints()).toBe(1100);
    orb.setMap(home(20));
    // Still the old sphere, on its way out.
    expect(lines().geometry.index).toBe(random);
    run(150);
    expect(uniform('light')).toBeLessThan(0.7);
    run(1000);
    expect(uniform('light')).toBeCloseTo(1, 2);
    expect(shownPoints()).toBe(1 + 3 + 20);
    expect(lines().geometry.index).not.toBe(random);
    expect(lines().geometry.drawRange.count).toBe((3 + 20) * 2);
    expect([...points().array.slice(0, 3)]).toEqual([0, 0, 0]);

    orb.setMap(null);
    run(1000);
    expect(shownPoints()).toBe(1100);
    expect(lines().geometry.index!.array).toBe(random!.array);
  });

  it.each([1, 2, 5000])('forms a shape from all its points and goes back, with %i devices', (devices) => {
    orb.setMap(home(devices));
    run(1000);
    const sphere = points().array.slice();
    const sphereLines = lines().geometry.index;
    expect(pointUniform('formed')).toBe(0);
    orb.showShape('warning');
    run(2500);
    // Every point shows in a shape, at the size it has without a map.
    expect(pointUniform('formed')).toBeGreaterThan(0.99);
    expect(lines().geometry.index).not.toBe(sphereLines);
    expect(points().array.every((value) => Number.isFinite(value))).toBe(true);
    orb.showShape(null);
    run(5000);
    expect(pointUniform('formed')).toBeLessThan(0.01);
    expect(lines().geometry.index).toBe(sphereLines);
    expect(points().array).toEqual(sphere);
  });

  it('shows the colours of the networks while it rests, and not in a call or a shape', () => {
    orb.setMap({ devices: [[0, -1, 2, 1], [0, 0, 2, 1], [1, -1, 2, 0]], links: [[0, 2]] });
    run(1500);
    expect([...(attribute('tinted').array as Float32Array).slice(0, 6)]).toEqual([0, 1, 1, 1, 0, 0]);
    expect([...(attribute('tint').array as Float32Array).slice(3, 6)].map((part) => Math.round(part * 255))).toEqual([255, 176, 64]);
    // The lines take the colours of the points they join.
    expect(lines().geometry.getAttribute('tint')).toBe(attribute('tint'));
    expect(lines().geometry.drawRange.count).toBe((2 + 3 + 1) * 2);
    expect(pointUniform('own')).toBeGreaterThan(0.99);
    expect(uniform('own')).toBe(pointUniform('own'));
    orb.setLook('speaking');
    run(1500);
    expect(pointUniform('own')).toBeLessThan(0.01);
    orb.setLook('idle');
    run(1500);
    expect(pointUniform('own')).toBeGreaterThan(0.99);
    orb.showShape('house');
    run(2500);
    expect(pointUniform('own')).toBeLessThan(0.01);
    orb.showShape(null);
    run(5000);
    expect(pointUniform('own')).toBeGreaterThan(0.99);
    // Points of its own have none.
    orb.setMap(null);
    run(1000);
    expect((attribute('tinted').array as Float32Array).some((value) => value !== 0)).toBe(false);
  });

  it('changes behind a shape without going dark', () => {
    orb.setLook('speaking');
    orb.showShape('house');
    run(2500);
    const light = uniform('light');
    orb.setMap(home(40));
    run(32);
    expect(shownPoints()).toBe(1 + 3 + 40);
    expect(uniform('light')).toBeCloseTo(light, 1);
  });

  it('can be given at the start, leaves the same map alone, and takes anything else as none', () => {
    orb.dispose();
    orb = make({ map: home(7) });
    run(100);
    expect(shownPoints()).toBe(1 + 3 + 7);
    const { version } = attribute('shown');
    orb.setMap(home(7));
    run(1000);
    expect(attribute('shown').version).toBe(version);
    orb.setMap({ devices: 'all' } as never);
    run(1000);
    expect(shownPoints()).toBe(1100);
  });
});

describe('looks', () => {
  it('breathes in amber while a call connects, then holds still in green', () => {
    const range = (ms: number) => {
      let [low, high, small, big] = [1, 0, 9, 0];
      for (let t = 0; t < ms; t += 48) {
        run(48);
        [low, high] = [Math.min(low, uniform('light')), Math.max(high, uniform('light'))];
        [small, big] = [Math.min(small, group().scale.x), Math.max(big, group().scale.x)];
      }
      return { light: high - low, size: big - small };
    };
    orb.setLook('connecting');
    run(3000);
    expect(uniform('colour').x).toBeGreaterThan(uniform('colour').y);
    expect(range(4000).light).toBeGreaterThan(0.4);
    orb.setLook('ready');
    // The tint crosses over and does not cut.
    const amber = uniform('colour').x;
    run(16);
    expect(amber - uniform('colour').x).toBeLessThan(0.05);
    run(5000);
    expect(uniform('colour').y).toBeGreaterThan(0.9);
    expect(uniform('colour').x).toBeLessThan(0.4);
    const still = range(4000);
    expect(still.light).toBeLessThan(0.001);
    expect(still.size).toBeLessThan(0.001);
    // A shape with its own tint keeps it.
    orb.showShape('warning');
    run(3000);
    expect(uniform('colour').x).toBeGreaterThan(0.95);
  });

  it('follows a new accent', () => {
    orb.setLook('working');
    run(4000);
    expect(uniform('colour').z).toBeGreaterThan(0.95);
    orb.setAccent([255, 80, 40]);
    run(4000);
    expect(uniform('colour').x).toBeGreaterThan(0.95);
    expect(uniform('colour').z).toBeLessThan(0.2);
  });

  it('ripples with the voice, gives way to a shape, and is at rest without a call', () => {
    const depth = () => uniform('ripple').x as number;
    orb.setMeters({ voice: () => 0.2, mic: () => 0.2 });
    orb.setLook('thinking');
    run(1000);
    // The voice is not being heard yet.
    expect(depth()).toBe(0);
    orb.setLook('speaking');
    run(1500);
    expect(depth()).toBeGreaterThan(0.05);
    expect(depth()).toBeLessThanOrEqual(0.06);
    expect(uniform('ripple').y).toBe(0);
    orb.showShape('house');
    run(1000);
    expect(depth()).toBeLessThan(0.001);
    orb.showShape(null);
    run(4000);
    orb.setLook('hearing');
    run(3000);
    expect(depth()).toBe(0);
    expect(uniform('ripple').y).toBeGreaterThan(0.02);
    orb.setMeters(null);
    run(4000);
    expect(uniform('ripple').y).toBe(0);
  });

  it('keeps drawing when a meter throws, as one on a closed audio node may, and takes the next one', () => {
    const closed = () => {
      throw new Error('The node is closed.');
    };
    orb.setMeters({ voice: closed, mic: closed });
    for (const look of ['speaking', 'hearing'] as const) {
      orb.setLook(look);
      const before = renders;
      run(160);
      expect(renders).toBe(before + 10);
      expect(frames.size).toBe(1);
      expect([uniform('ripple').x, uniform('ripple').y]).toEqual([0, 0]);
    }
    const working = {
      level: 0.2,
      voice: () => 0,
      mic() {
        return this.level;
      },
    };
    orb.setMeters(working);
    run(3000);
    expect(uniform('ripple').y).toBeGreaterThan(0.02);
  });

  it('beats while a reply is worked out', () => {
    orb.setLook('thinking');
    run(3000);
    let [small, big] = [9, 0];
    for (let i = 0; i < 80; i++) {
      run(16);
      [small, big] = [Math.min(small, group().scale.x), Math.max(big, group().scale.x)];
    }
    expect(big - small).toBeGreaterThan(0.025);
    expect(big).toBeLessThan(1.05);
  });
});

describe('the field behind', () => {
  const at = () => field().geometry.getAttribute('position').array.slice() as Float32Array;

  it('drifts, and does not rush after a stall', () => {
    run(500);
    const start = at();
    run(2000);
    const before = at();
    expect(before).not.toEqual(start);
    run(60_000, 60_000);
    const after = at();
    // Points at an edge go round to the other one.
    const steps = [...after].map((v, i) => Math.abs(v - before[i]!)).filter((d) => d < 1);
    expect(Math.max(...steps)).toBeLessThan(0.02);
  });

  it('has the colour of the look, muted, and breathes a little while connecting', () => {
    const { uniforms } = (run(3000), field().material);
    expect(uniforms.light!.value).toBeCloseTo(1, 5);
    const idle = uniforms.colour!.value.clone();
    orb.setLook('connecting');
    run(16);
    expect(uniforms.colour!.value.distanceTo(idle)).toBeLessThan(0.05);
    let [low, high] = [2, 0];
    run(3000);
    for (let n = 0; n < 200; n++) {
      run(16);
      low = Math.min(low, uniforms.light!.value);
      high = Math.max(high, uniforms.light!.value);
    }
    expect(low).toBeGreaterThan(0.6);
    expect(low).toBeLessThan(0.75);
    expect(high).toBeGreaterThan(0.95);
    const { x, y, z } = uniforms.colour!.value;
    expect(x).toBeGreaterThan(y);
    expect(y).toBeGreaterThan(z);
    expect(x).toBeLessThan(0.96);
  });
});

describe('inside a dashboard', () => {
  it('has fewer drifting points in a small card, and more in a large one', () => {
    orb.resize(412, 412);
    run(6000);
    expect(size).toEqual([412, 412]);
    expect(field().geometry.drawRange.count).toBeLessThanOrEqual(500);
    expect(uniform('dpr')).toBeLessThan(1);
    orb.resize(900, 900);
    expect(uniform('dpr')).toBe(1);
    run(6000);
    expect(field().geometry.drawRange.count).toBeGreaterThan(500);
  });

  it('draws at once after a change of size, which clears the canvas', () => {
    run(100);
    const before = renders;
    orb.resize(500, 400);
    expect(renders).toBe(before + 1);
  });

  it('waits while the canvas has no size, and starts when it gets one', () => {
    orb.dispose();
    renders = 0;
    orb = make({}, [0, 0]);
    expect(frames.size).toBe(0);
    orb.setLook('speaking');
    orb.showShape('house');
    expect(renders).toBe(0);
    orb.resize(300, 300);
    run(100);
    expect(renders).toBeGreaterThan(1);
    orb.resize(0, 0);
    expect(frames.size).toBe(0);
    orb.resize(NaN, 300);
    expect(frames.size).toBe(0);
    orb.resize(300, 300);
    expect(frames.size).toBe(1);
  });

  it('stops drawing while the page is hidden, and comes back as the sphere', () => {
    orb.showShape('house');
    run(2500);
    hide(true);
    expect(frames.size).toBe(0);
    orb.showShape('lock');
    now += 20_000;
    hide(false);
    expect(frames.size).toBe(1);
    run(4000);
    expect(group().rotation.x).toBeCloseTo(0.32, 5);
    // Another event with nothing changed starts no second loop.
    hide(false);
    expect(frames.size).toBe(1);
  });

  it('releases the WebGL context, the frame, the listener and its buffers when disposed, once', () => {
    run(100);
    const freed: string[] = [];
    for (const { name, part } of [{ name: 'lines', part: lines() }, { name: 'points', part: group().children[1] as Three.Points }, { name: 'field', part: field() }]) {
      part.geometry.addEventListener('dispose', () => freed.push(`${name} geometry`));
      (part.material as Three.Material).addEventListener('dispose', () => freed.push(`${name} material`));
    }
    expect(frames.size).toBe(1);
    expect(listeners.get('visibilitychange')!.size).toBe(1);
    orb.dispose();
    orb.dispose();
    expect(frames.size).toBe(0);
    expect([...listeners.values()].every((set) => set.size === 0)).toBe(true);
    expect(told).toEqual(['dispose', 'lose context']);
    expect(freed.sort()).toEqual(['field geometry', 'field material', 'lines geometry', 'lines material', 'points geometry', 'points material']);
    // Nothing that is called late brings it back.
    const before = renders;
    orb.setLook('working');
    orb.setAccent([1, 2, 3]);
    orb.showShape('house');
    orb.resize(200, 200);
    orb.setMeters(null);
    expect(frames.size).toBe(0);
    expect(renders).toBe(before);
  });

  it('does nothing, and does not throw, in a browser without WebGL', () => {
    orb.dispose();
    broken = true;
    listeners.clear();
    renders = 0;
    orb = make();
    orb.setLook('speaking');
    orb.setMeters({ voice: () => 1, mic: () => 1 });
    orb.showShape('house');
    orb.showShape(null);
    orb.setAccent([1, 2, 3]);
    orb.resize(300, 300);
    orb.dispose();
    expect([frames.size, listeners.size, renders]).toEqual([0, 0, 0]);
  });
});

describe('with reduced motion', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    orb.dispose();
    renders = 0;
    orb = make({ reducedMotion: true });
  });

  it('draws one still picture for each change, and never asks for a frame', () => {
    expect(renders).toBe(1);
    const [turned, dots] = [group().rotation.y, field().geometry.getAttribute('position').array.slice()];
    orb.setLook('connecting');
    expect(renders).toBe(2);
    expect(uniform('colour').x).toBe(1);
    expect([group().scale.x, uniform('light')]).toEqual([1, 1]);
    orb.setMeters({ voice: () => 1, mic: () => 1 });
    orb.setLook('speaking');
    expect(uniform('ripple').toArray()).toEqual([0, 0, 0]);
    orb.setAccent([255, 0, 0]);
    expect(uniform('colour').toArray()).toEqual([1, 0, 0]);
    vi.advanceTimersByTime(60_000);
    expect(renders).toBe(4);
    expect(frames.size).toBe(0);
    expect(group().rotation.y).toBe(turned);
    expect(field().geometry.getAttribute('position').array).toEqual(dots);
  });

  it('draws the home at once, and a shape from it with every point', () => {
    const points3 = (group().children[1] as Three.Points<Three.BufferGeometry, Three.ShaderMaterial>);
    orb.setMap({ devices: [[0, -1, 1], [0, 0, 1]] });
    expect(frames.size).toBe(0);
    expect((points3.geometry.getAttribute('shown').array as Float32Array).reduce((sum, value) => sum + value, 0)).toBe(4);
    expect([...points().array.slice(0, 3)]).toEqual([0, 0, 0]);
    const sphere = points().array.slice();
    orb.showShape('warning');
    expect(points3.material.uniforms.formed!.value).toBe(1);
    orb.showShape(null);
    expect(points3.material.uniforms.formed!.value).toBe(0);
    expect(points().array).toEqual(sphere);
  });

  it('switches to a shape and back at once, with no morph', () => {
    const sphere = points().array.slice();
    orb.showShape('warning');
    const warning = points().array.slice();
    expect(warning).not.toEqual(sphere);
    expect([group().rotation.x, group().rotation.y]).toEqual([0, 0]);
    expect(uniform('colour').x).toBe(1);
    orb.showShape('house');
    expect(points().array).not.toEqual(warning);
    expect(frames.size).toBe(0);
    orb.showShape(null);
    expect(points().array).toEqual(sphere);
    expect(group().rotation.x).toBeCloseTo(0.32, 9);
  });

  it('lets a shape go a while after its last word, and keeps no timer once disposed', () => {
    const sphere = points().array.slice();
    orb.showShape('house');
    vi.advanceTimersByTime(AFTER_WORD_S * 1000 - 100);
    orb.showShape('house');
    vi.advanceTimersByTime(AFTER_WORD_S * 1000 - 100);
    expect(points().array).not.toEqual(sphere);
    vi.advanceTimersByTime(200);
    expect(points().array).toEqual(sphere);
    orb.showShape('house');
    orb.dispose();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('leaves the shape it shows alone, and its time too, when the id is not known', () => {
    const sphere = points().array.slice();
    orb.showShape('house');
    const house = points().array.slice();
    vi.advanceTimersByTime(AFTER_WORD_S * 1000 - 100);
    orb.showShape('no such shape');
    expect(points().array).toEqual(house);
    vi.advanceTimersByTime(200);
    expect(points().array).toEqual(sphere);
  });

  it('draws what it should show when the page is seen again', () => {
    hide(true);
    const before = renders;
    orb.setLook('ready');
    expect(renders).toBe(before);
    hide(false);
    expect(renders).toBe(before + 1);
    expect(uniform('colour').y).toBeCloseTo(235 / 255, 5);
  });
});

describe('looking round the sphere', () => {
  /** How many times narrower the view is than at no zoom, in a canvas of 900 by 900. */
  const zoomed = () => 900 / (2 * 288 * 2.6) / Math.tan((camera.fov * Math.PI) / 360);

  it('zooms in by narrowing the view, as far as a limit, and shows a call at the full size', () => {
    orb = make();
    run(100);
    expect(zoomed()).toBeCloseTo(1, 3);
    orb.zoomBy(3);
    run(1500);
    expect(zoomed()).toBeCloseTo(3, 2);
    orb.zoomBy(100);
    run(2000);
    expect(zoomed()).toBeCloseTo(9, 2);
    orb.zoomBy(0.001);
    run(2000);
    expect(zoomed()).toBeCloseTo(1, 3);
    for (const factor of [0, -2, Number.NaN, Number.POSITIVE_INFINITY]) orb.zoomBy(factor);
    run(1000);
    expect(zoomed()).toBeCloseTo(1, 3);
    orb.zoomBy(4);
    run(1500);
    orb.setLook('speaking');
    run(1500);
    expect(zoomed()).toBeCloseTo(1, 3);
    // It does not jump back in when the call is over.
    orb.setLook('idle');
    run(1500);
    expect(zoomed()).toBeCloseTo(1, 3);
  });

  it('turns with a drag, and does not turn by itself while it is held or zoomed in', () => {
    orb = make();
    run(500);
    const upright = group().rotation.x;
    orb.hold(true);
    run(2500);
    const still = group().rotation.y;
    run(1000);
    expect(group().rotation.y - still).toBeLessThan(0.002);
    // The sphere is 288 pixels in radius, so its front goes with the pointer.
    orb.turn(90, 0);
    run(16);
    expect(group().rotation.y - still).toBeCloseTo(90 / 288, 2);
    orb.turn(0, 100_000);
    run(16);
    expect(group().rotation.x - upright).toBeCloseTo(1.4, 3);
    orb.turn(Number.NaN, 5);
    run(16);
    expect(group().rotation.x - upright).toBeCloseTo(1.4, 3);
    // Let go, it stands up again and turns as before.
    orb.hold(false);
    run(4000);
    expect(group().rotation.x - upright).toBeCloseTo(0, 3);
    const before = group().rotation.y;
    run(1000);
    expect(group().rotation.y - before).toBeGreaterThan(0.05);
    orb.zoomBy(2);
    run(3000);
    const zoomedIn = group().rotation.y;
    run(1000);
    expect(group().rotation.y - zoomedIn).toBeLessThan(0.002);
  });

  it('says where the points of the home are, while the sphere shows them', () => {
    const seen: { nodes: number; clear: number; x: number; y: number; named: number[] }[] = [];
    orb = make({
      map: { devices: [[0, -1, 2, 1], [0, 0, 2, 1]] },
      onSight: (sight) =>
        seen.push({ nodes: sight.nodes, clear: sight.clear, x: sight.places[0]!, y: sight.places[1]!, named: [...sight.named.slice(0, sight.nodes)] }),
    });
    run(1500);
    const last = seen.at(-1)!;
    expect(last.nodes).toBe(4);
    expect(last.clear).toBeGreaterThan(0.99);
    // Home Assistant is in the middle of the canvas.
    expect(last.x).toBeCloseTo(450, 3);
    expect(last.y).toBeCloseTo(450, 3);
    expect(last.named).toEqual([-1, -3, 0, 1]);
    orb.setLook('speaking');
    run(1500);
    expect(seen.at(-1)!.nodes).toBe(0);
    // Points of its own have no names.
    orb.setLook('idle');
    orb.setMap(null);
    run(2000);
    expect(seen.at(-1)!.nodes).toBe(0);
  });
});
