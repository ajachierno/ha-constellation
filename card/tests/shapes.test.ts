/** How points are spread over a shape, how shapes move, and what every shape of the library must keep to. */
import { describe, expect, it } from 'vitest';
import { lookColour } from '../src/core';
import { TONES } from '../src/sfx';
import { SHAPES } from '../src/shapes/index';
import { glide } from '../src/shapes/marks';
import { createMover } from '../src/shapes/motion';
import { sample, type Shape } from '../src/shapes/shape';

const shape = (outline: Shape['outline'], more: Partial<Shape> = {}): Shape => ({
  id: 'test',
  label: 'Test',
  family: 'data',
  keywords: ['test'],
  outline,
  motion: { kind: 'pulse', seconds: 1, amount: 0 },
  ...more,
});

const xs = (positions: Float32Array) => Array.from({ length: positions.length / 3 }, (_, i) => positions[i * 3]!);

describe('spreading points over a shape', () => {
  it('spaces them evenly along a stroke, corners included, and across its width', () => {
    const { centres, along, positions } = sample(shape([{ line: [[0.1, 0.1], [0.9, 0.1], [0.9, 0.5]], width: 0.1 }]), 120);
    const gaps: number[] = [];
    for (let i = 1; i < 120; i++) {
      gaps.push(Math.abs(centres[i * 2]! - centres[i * 2 - 2]!) + Math.abs(centres[i * 2 + 1]! - centres[i * 2 - 1]!));
      expect(along[i]).toBeGreaterThan(along[i - 1]!);
    }
    expect(Math.min(...gaps)).toBeCloseTo(0.01, 4);
    expect(Math.max(...gaps)).toBeCloseTo(0.01, 4);
    const across = Array.from({ length: 80 }, (_, i) => positions[i * 3 + 1]! - 0.1);
    for (const [low, high] of [[-0.05, -0.025], [-0.025, 0], [0, 0.025], [0.025, 0.05]] as const) {
      const share = across.filter((y) => y >= low && y < high).length / 80;
      expect(share).toBeGreaterThan(0.2);
      expect(share).toBeLessThan(0.3);
    }
  });

  it('fills an area evenly and stays inside it', () => {
    const { positions } = sample(shape([{ fill: [[0.2, 0.2], [0.8, 0.2], [0.8, 0.8], [0.2, 0.8]] }]), 900);
    for (let column = 0; column < 3; column++) {
      const inColumn = xs(positions).filter((x) => x >= 0.2 + column * 0.2 && x < 0.4 + column * 0.2).length;
      expect(Math.abs(inColumn - 300)).toBeLessThan(15);
    }
    expect(Math.min(...xs(positions))).toBeGreaterThanOrEqual(0.2);
    expect(Math.max(...xs(positions))).toBeLessThanOrEqual(0.8);
  });

  it('shares points out by length and weight, and gives depth', () => {
    const two = shape([{ line: [[0, 0], [1, 0]], part: 'a' }, { line: [[0, 1], [0.5, 1]], part: 'b', weight: 2 }], { depth: 0.2 });
    const { part, parts, positions } = sample(two, 100);
    expect(parts).toEqual(['a', 'b']);
    expect(part.filter((p) => p === 0)).toHaveLength(50);
    const z = Array.from({ length: 100 }, (_, i) => positions[i * 3 + 2]!);
    expect(Math.max(...z)).toBeGreaterThan(0.07);
    expect(Math.max(...z.map(Math.abs))).toBeLessThanOrEqual(0.1);
  });
});

describe('a story', () => {
  it('glides through its marks: exactly there on time, never past them, and with no jolt', () => {
    const marks = [[1, 0], [2, 1], [3, 1.5], [4, 0.5], [4.5, 0.5], [6, 2]] as const;
    const path = glide(marks);
    for (const [at, value] of marks) expect(path(at)).toBeCloseTo(value, 9);
    expect([path(-5), path(99)]).toEqual([0, 2]);
    let speed = 0;
    for (let t = 0; t < 7; t += 0.01) {
      const next = (path(t + 0.01) - path(t)) / 0.01;
      expect(Math.abs(next - speed)).toBeLessThan(0.15);
      speed = next;
      const i = marks.filter(([at]) => at <= t).length - 1;
      const near = [marks[Math.max(0, i)]![1], marks[Math.min(marks.length - 1, i + 1)]![1]];
      expect(path(t)).toBeGreaterThanOrEqual(Math.min(...near) - 1e-9);
      expect(path(t)).toBeLessThanOrEqual(Math.max(...near) + 1e-9);
    }
    // It passes a mark on the way up without stopping.
    expect((path(2.01) - path(1.99)) / 0.02).toBeGreaterThan(0.5);
  });

  it('moves, turns, sizes and lights only the part named, and stays at its end if told once', () => {
    const acts = { a: { x: [[0, 0], [1, 0.1]], turn: [[0, 0], [1, 90]], high: [[0, 1], [1, 0.5]], glow: [[0, 1], [1, 0.2]] } } as const;
    const two = (once: boolean) =>
      shape([{ line: [[0.5, 0.5], [0.5, 0.9]], part: 'a', width: 0 }, { line: [[0.1, 0.1], [0.4, 0.1]], width: 0 }], {
        motion: { kind: 'acts', seconds: 2, once, acts },
      });
    const at = (once: boolean, m: number) => {
      const made = sample(two(once), 100);
      const mover = createMover(two(once).motion, made);
      mover.at(m);
      const out = new Float64Array(3);
      const top = made.part.lastIndexOf(0);
      mover.place(top, out);
      const other = new Float64Array(3);
      mover.place(99, other);
      return { x: out[0]!, y: out[1]!, glow: mover.glow(top), rest: [...other], still: mover.glow(99) };
    };
    // Half as tall, turned to the left, and moved to the right.
    const end = at(true, 9);
    expect(end.x).toBeCloseTo((-0.2 + 0.1) * 1.7, 1);
    expect(end.y).toBeCloseTo(0, 5);
    expect(end.glow).toBeCloseTo(0.2, 9);
    expect([end.rest, end.still]).toEqual([at(true, 0).rest, 1]);
    // Without it, the story starts again.
    expect(at(false, 2.0001).glow).toBeCloseTo(1, 3);
  });
});

/** Every shape there is. A new one is added here by hand, so that none gets in unseen. */
const IDS = [
  ...['air-conditioner', 'air-purifier', 'airplane', 'alarm-clock', 'ambulance', 'anchor', 'antenna', 'apple', 'arrow-down', 'arrow-up'],
  ...['at-sign', 'atom', 'avocado', 'axe', 'baby', 'balloon', 'banana', 'bandage', 'bank', 'barcode'],
  ...['baseball', 'basket', 'basketball', 'bat', 'bathtub', 'battery', 'bed', 'bee', 'beer', 'bell'],
  ...['bicycle', 'bird', 'blinds', 'bluetooth', 'boat', 'bone', 'book', 'bookmark', 'bookshelf', 'bottle'],
  ...['bowling', 'brain', 'bread', 'bridge', 'briefcase', 'broom', 'browser', 'bucket', 'bulb', 'burger'],
  ...['bus', 'butterfly', 'cactus', 'cake', 'calculator', 'calendar', 'camera', 'campfire', 'candle', 'car'],
  ...['carrot', 'cart', 'castle', 'cat', 'chair', 'chandelier', 'chart', 'check', 'cheese', 'cherry'],
  ...['chess', 'chicken', 'chicken-wing', 'chili', 'chip', 'christmas-tree', 'clap', 'clapperboard', 'clipboard', 'clock'],
  ...['cloud', 'cocktail', 'coffee', 'coin', 'comet', 'compass', 'computer', 'computer-mouse', 'cookie', 'cooking-pot'],
  ...['cow', 'credit-card', 'crib', 'cross', 'crown', 'cupcake', 'curtain', 'cutlery', 'database', 'desk'],
  ...['diamond', 'dice', 'dimmer', 'dinosaur', 'dishwasher', 'dna', 'document', 'dog', 'donut', 'door'],
  ...['door-sensor', 'doorbell', 'download', 'dragon', 'drill', 'drone', 'drop', 'drum', 'dryer', 'duck'],
  ...['dumbbell', 'easter-egg', 'egg', 'electric-meter', 'elephant', 'envelope', 'ev-charger', 'exclamation', 'eye', 'factory'],
  ...['family', 'fan', 'faucet', 'fence', 'fingerprint', 'fire-truck', 'fireplace', 'fireworks', 'fish', 'fishing-rod'],
  ...['flag', 'flame', 'flashlight', 'flask', 'flower', 'fog', 'folder', 'fridge', 'fries', 'frog'],
  ...['fuel-pump', 'funnel', 'game-controller', 'garage-door', 'gate', 'gauge', 'gear', 'generator', 'ghost', 'gift'],
  ...['glasses', 'globe', 'golf', 'graduation-cap', 'grapes', 'grill', 'guitar', 'hail', 'hammer', 'handshake'],
  ...['hashtag', 'hat', 'headphones', 'heart', 'heartbeat', 'helicopter', 'hiking-boot', 'horse', 'hose', 'hospital'],
  ...['hot-air-balloon', 'hot-dog', 'hot-tub', 'hourglass', 'house', 'humidifier', 'hurricane', 'ice-cream', 'icicle', 'infinity'],
  ...['key', 'keyboard', 'kite', 'ladder', 'ladybug', 'lantern', 'laptop', 'laugh', 'lawn-mower', 'leaf'],
  ...['lemon', 'light-strip', 'lighthouse', 'lightning', 'link', 'lock', 'magic-wand', 'magnet', 'magnifier', 'mailbox'],
  ...['map', 'medal', 'megaphone', 'microphone', 'microscope', 'microwave', 'minus', 'mirror', 'moon', 'motion-sensor'],
  ...['motorcycle', 'mountain', 'mouse', 'mushroom', 'note', 'nut-and-bolt', 'outlet', 'oven', 'owl', 'package'],
  ...['paint-roller', 'paintbrush', 'palette', 'palm-tree', 'paper-plane', 'paperclip', 'parking', 'party-popper', 'passport', 'paw'],
  ...['peace', 'pencil', 'penguin', 'percent', 'person', 'phone', 'piano', 'pig', 'piggy-bank', 'pill'],
  ...['pin', 'pine-tree', 'pipe', 'pizza', 'planet', 'play', 'playing-cards', 'plug', 'plus', 'police-car'],
  ...['pool', 'popcorn', 'power-button', 'power-strip', 'price-tag', 'printer', 'pumpkin', 'puzzle', 'qr-code', 'question'],
  ...['rabbit', 'radiator', 'radio', 'rainbow', 'raincloud', 'receipt', 'recycle', 'remote-control', 'rf-433', 'ribbon'],
  ...['ring', 'road', 'robot', 'rocket', 'router', 'ruler', 'runner', 'sad-face', 'safe', 'sailboat'],
  ...['santa-hat', 'satellite', 'satellite-dish', 'saw', 'scale', 'scene', 'school', 'scissors', 'scooter', 'screwdriver'],
  ...['seedling', 'server', 'shamrock', 'shark', 'shed', 'shield', 'shirt', 'shoe', 'shopping-bag', 'shovel'],
  ...['shower', 'siren', 'skateboard', 'skull', 'sleep', 'smartwatch', 'smile', 'smoke-detector', 'snail', 'snake'],
  ...['snowflake', 'snowman', 'soccer-ball', 'sofa', 'solar-panel', 'speaker', 'speech-bubble', 'spider', 'sprinkler', 'stairs'],
  ...['star', 'stethoscope', 'stop-sign', 'stopwatch', 'store', 'stove', 'submarine', 'suitcase', 'sun', 'sunrise'],
  ...['sunset', 'sushi', 'swimmer', 'switch', 'sync', 'syringe', 'tablet', 'taco', 'tape-measure', 'target'],
  ...['taxi', 'teapot', 'teddy-bear', 'tennis', 'tent', 'thermometer', 'thermostat', 'thought-bubble', 'thread', 'thumbs-down'],
  ...['thumbs-up', 'ticket', 'toilet', 'toolbox', 'tooth', 'tornado', 'tractor', 'traffic-light', 'train', 'trash-can'],
  ...['tree', 'trophy', 'truck', 'trumpet', 'turkey', 'turtle', 'tv', 'umbrella', 'unicorn', 'usb'],
  ...['vacuum', 'valve', 'violin', 'volcano', 'wallet', 'warning', 'washing-machine', 'water-heater', 'watermelon', 'wave'],
  ...['waving-hand', 'whale', 'wifi', 'wind', 'window', 'wine-glass', 'wink', 'wrench', 'yin-yang', 'yoga'],
  ...['zigbee'],
];

describe('the library', () => {
  it('is exactly the shapes listed here, each once', () => {
    expect(SHAPES.map(({ id }) => id).sort()).toEqual(IDS);
    expect(new Set(IDS).size).toBe(IDS.length);
    expect(new Set(SHAPES.map(({ label }) => label)).size).toBe(SHAPES.length);
    for (const { label } of SHAPES) expect(label).toMatch(/^[A-Z][a-z ]+$/);
  });

  it('has words for every shape, lower case and none of them blank or shared', () => {
    for (const { id, keywords, weak = [], except = [] } of SHAPES) {
      expect(keywords.length, id).toBeGreaterThan(0);
      for (const word of [...keywords, ...weak, ...except]) {
        expect(word, id).toBe(word.toLowerCase().trim());
        expect(word, id).not.toBe('');
      }
    }
    // As they are heard, which leaves out apostrophes and hyphens.
    const heard = SHAPES.flatMap(({ keywords, weak = [], except = [] }) => [...keywords, ...weak, ...except]).map((word) =>
      word.replaceAll("'", '').replaceAll('-', ' '),
    );
    expect(heard.filter((word, i) => heard.indexOf(word) !== i)).toEqual([]);
  });

  it('gives every shape a sound, and has no sound that no shape uses', () => {
    expect([...new Set(SHAPES.map(({ family }) => family))].sort()).toEqual(Object.keys(TONES).sort());
  });

  it('has eight scenes, whose stories start again where they began unless they are told once', () => {
    const scenes = SHAPES.filter((s) => s.scene);
    expect(scenes.map((s) => s.id)).toEqual(['rocket', 'paper-plane', 'coffee', 'fireworks', 'gift', 'lightning', 'broom', 'handshake']);
    for (const { motion, scene, outline } of scenes) {
      if (!('kind' in motion) || motion.kind !== 'acts') throw new Error('not a story');
      expect(!!motion.once).toBe(!!scene!.once);
      expect(scene!.seconds).toBeLessThanOrEqual(motion.seconds);
      const parts = new Set(outline.map((piece) => piece.part));
      for (const [part, act] of Object.entries(motion.acts)) {
        expect(parts).toContain(part);
        for (const [what, marks] of Object.entries(act)) {
          if (what === 'pivot') continue;
          const times = (marks as [number, number][]).map(([at]) => at);
          expect(times.every((at, i) => i === 0 || at > times[i - 1]!)).toBe(true);
          if (!motion.once) expect(glide(marks as [number, number][])(motion.seconds)).toBeCloseTo((marks as [number, number][])[0]![1], 9);
        }
      }
    }
  });

  it('tints only the warning and the lightning, which are the urgent ones, in the amber the sphere has while it connects', () => {
    const tinted = SHAPES.filter((s) => s.tint);
    expect(tinted.map((s) => s.id)).toEqual(['warning', 'lightning']);
    expect(SHAPES.filter((s) => s.urgent)).toEqual(tinted);
    for (const { tint } of tinted) expect(tint).toEqual(lookColour('connecting', [0, 0, 0]));
  });

  describe.each(SHAPES.map((s) => [s.id, s] as const))('%s', (_id, s) => {
    it('is drawn inside the square', () => {
      // As it is written, since `sample` moves what is outside to the edge.
      const corners = s.outline.flatMap((piece): (readonly [number, number])[] => {
        if ('line' in piece) return [...piece.line];
        if ('fill' in piece) return [...piece.fill];
        const [cx, cy, radius, from, to] = piece.arc;
        return Array.from({ length: 361 }, (_, i) => {
          const angle = ((from + ((to - from) * i) / 360) * Math.PI) / 180;
          return [cx + radius * Math.cos(angle), cy + (piece.ry ?? radius) * Math.sin(angle)] as const;
        });
      });
      expect(corners.filter((at) => at.some((v) => !(v >= -1e-9 && v <= 1 + 1e-9)))).toEqual([]);
    });

    it.each([200, 1100, 3000])('builds with %i points, no deeper than it should be and the same each time', (count) => {
      const made = sample(s, count);
      expect(made.positions).toHaveLength(count * 3);
      expect(made.along).toHaveLength(count);
      expect([...made.positions.filter((v, i) => i % 3 === 2 && !(Math.abs(v) <= 0.2))]).toEqual([]);
      expect(sample(s, count)).toEqual(made);
      expect(made.links.length).toBeGreaterThan(count);
      expect(Math.max(...made.links)).toBeLessThan(count);
    });

    it('has lines that join points of one piece only, and close ones, each once', () => {
      const { links, part, positions } = sample(s, 1100);
      const seen = new Set<number>();
      let across = 0;
      let furthest = 0;
      for (let i = 0; i < links.length; i += 2) {
        const [a, b] = [links[i]!, links[i + 1]!];
        if (part[a] !== part[b]) across++;
        furthest = Math.max(
          furthest,
          Math.hypot(positions[a * 3]! - positions[b * 3]!, positions[a * 3 + 1]! - positions[b * 3 + 1]!),
        );
        seen.add(Math.min(a, b) * 1100 + Math.max(a, b));
      }
      expect(across).toBe(0);
      expect(furthest).toBeLessThan(0.15);
      expect(seen.size).toBe(links.length / 2);
    });

    it('moves without a jump, from a standing start, and never far out', () => {
      const count = 300;
      const mover = createMover(s.motion, sample(s, count));
      const out = new Float64Array(3);
      const now = new Float64Array(count * 3);
      const at = (m: number) => {
        mover.at(m);
        for (let i = 0; i < count; i++) {
          mover.place(i, out);
          now.set(out, i * 3);
        }
        return Float64Array.from(now);
      };
      const glows = () => Float64Array.from({ length: count }, (_, i) => mover.glow(i));
      const dimmed = (a: Float64Array, b: Float64Array) => a.reduce((most, v, i) => Math.max(most, Math.abs(v - b[i]!)), 0);
      const inRange = (all: Float64Array) => all.every((v) => v >= 0 && v <= 1.000001);
      let before = at(0);
      let glow = glows();
      let light = mover.light();
      expect(light).toBe(1);
      for (let m = 0.016; m < 24; m += 0.016) {
        const next = at(m);
        let far = 0;
        let reach = 0;
        for (let i = 0; i < next.length; i += 3) {
          far = Math.max(far, Math.hypot(next[i]! - before[i]!, next[i + 1]! - before[i + 1]!, next[i + 2]! - before[i + 2]!));
          reach = Math.max(reach, Math.hypot(next[i]!, next[i + 1]!, next[i + 2]!));
        }
        // 0.065 of the sphere's radius in a frame is about 4 radii a second.
        expect(far).toBeLessThan(0.065);
        // A scene has more room, and one that flies off goes out of view.
        expect(reach).toBeLessThan(s.scene?.once ? 2.7 : s.scene ? 1.6 : 1.35);
        expect(Math.abs(mover.light() - light)).toBeLessThan(0.05);
        light = mover.light();
        const shine = glows();
        expect(inRange(shine)).toBe(true);
        // A part goes from dark to lit in a tenth of a second at the quickest.
        expect(dimmed(shine, glow)).toBeLessThan(0.17);
        glow = shine;
        before = next;
      }
    });
  });
});
