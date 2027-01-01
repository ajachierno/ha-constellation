/** The sphere: a cloud of points linked to their neighbours, coloured by the stage of the call. */
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  DynamicDrawUsage,
  Group,
  LineSegments,
  MathUtils,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
  type IUniform,
} from 'three';
import { BEAT_LIGHT, BEAT_SIZE, createActivity, RIPPLE_GLSL, type Now } from './activity';
import { BREATH_SHARE, createAmbient, createCountPicker, DISTANCE, FEWEST_POINTS } from './ambient';
import type { CallPhase } from './callphase';
import { createConstellation } from './constellation';
import { isDeviceMap, layoutMap, type DeviceMap } from './devicemap';
import { AFTER_WORD_S } from './sequence';
import { SHAPES } from './shapes/index';
import { fitFor } from './stage';

/** Red, green and blue, each from 0 to 255. */
export type RGB = [number, number, number];

/** How loud each side of a call is at this moment, as the root mean square of the samples. */
export type Meters = { voice: () => number; mic: () => number };

/** How the sphere looks: a stage of a call, or what there is without one. */
export type Look = CallPhase | 'idle' | 'error';

const AMBER: RGB = [255, 170, 60];
const RED: RGB = [255, 70, 60];
/** What an idle sphere's colour leans towards, and how far it goes. */
const IDLE_GREY = 150;
const IDLE_SHARE = 0.6;
/** How far the accent goes towards white while the user is heard. */
const HEARING_SHARE = 0.4;

/** The colour of a look. The stages that ask something of the user keep their own, whatever the accent. */
export function lookColour(look: Look, accent: RGB): RGB {
  switch (look) {
    case 'connecting':
      return AMBER;
    case 'error':
      return RED;
    case 'ready':
      return [95, 235, 120];
    case 'hearing':
      return accent.map((part) => part + (255 - part) * HEARING_SHARE) as RGB;
    case 'idle':
      return accent.map((part) => part + (IDLE_GREY - part) * IDLE_SHARE) as RGB;
    default:
      return accent;
  }
}

// spin: radians per second. pulse: breathing depth. rate: breathing speed. dim: how much light a breath takes away.
const LOOK_MOTION: Record<Look, { spin: number; pulse: number; rate: number; dim?: number }> = {
  idle: { spin: 0.072, pulse: 0.01, rate: 1.4 },
  connecting: { spin: 0.072, pulse: 0.05, rate: 2.4, dim: 0.55 },
  ready: { spin: 0.072, pulse: 0, rate: 1.4 },
  hearing: { spin: 0.12, pulse: 0.06, rate: 9 },
  // Its own movement is the heartbeat, and that of a reply is the ripple.
  thinking: { spin: 0.36, pulse: 0, rate: 1.4 },
  speaking: { spin: 0.11, pulse: 0.01, rate: 1.4 },
  working: { spin: 0.36, pulse: 0.02, rate: 1.4 },
  error: { spin: 0.048, pulse: 0.09, rate: 1.4 },
};

/** Share of the remaining distance to cover in `dt` seconds. About 95% after one second. */
const ease = (dt: number) => 1 - Math.exp(-3 * dt);

export function stepColour(current: RGB, target: RGB, dt: number): RGB {
  const a = ease(dt);
  return [
    current[0] + (target[0] - current[0]) * a,
    current[1] + (target[1] - current[1]) * a,
    current[2] + (target[2] - current[2]) * a,
  ];
}

/** Points in a unit sphere: a dense core plus a looser shell, like a star cluster. */
export function generatePoints(count: number, random: () => number = Math.random) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const u = random() * 2 - 1;
    const angle = random() * Math.PI * 2;
    const r = Math.pow(random(), i < count / 2 ? 1.15 : 0.5);
    const s = Math.sqrt(1 - u * u);
    positions.set([r * s * Math.cos(angle), r * u, r * s * Math.sin(angle)], i * 3);
    sizes[i] = 0.45 + random() * 1.1;
    phases[i] = random() * Math.PI * 2;
  }
  return { positions, sizes, phases };
}

/** Index pairs linking each point to its `k` nearest neighbours closer than sqrt(maxDistSq). */
export function neighbourEdges(positions: Float32Array, k = 3, maxDistSq = 0.03): Uint16Array {
  const count = positions.length / 3;
  const pairs = new Set<number>();
  for (let i = 0; i < count; i++) {
    const near: [number, number][] = [];
    for (let j = 0; j < count; j++) {
      if (j === i) continue;
      const dx = positions[i * 3]! - positions[j * 3]!;
      const dy = positions[i * 3 + 1]! - positions[j * 3 + 1]!;
      const dz = positions[i * 3 + 2]! - positions[j * 3 + 2]!;
      const d = dx * dx + dy * dy + dz * dz;
      if (d < maxDistSq) near.push([d, j]);
    }
    near.sort((a, b) => a[0] - b[0]);
    for (const [, j] of near.slice(0, k)) pairs.add(Math.min(i, j) * count + Math.max(i, j));
  }
  const sorted = [...pairs].sort((a, b) => a - b);
  return Uint16Array.from(sorted.flatMap((p) => [Math.floor(p / count), p % count]));
}

const POINT_VERTEX = `${RIPPLE_GLSL}
  attribute float size;
  attribute float plain;
  attribute float shown;
  attribute float phase;
  attribute float glow;
  attribute vec3 tint;
  attribute float tinted;
  uniform float time;
  uniform float dpr;
  uniform float formed;
  varying float vGlow;
  varying float vDepth;
  varying float vTwinkle;
  varying vec3 vTint;
  varying float vTinted;
  void main() {
    vTint = tint;
    vTinted = tinted;
    vec4 view = modelViewMatrix * vec4(rippled(position), 1.0);
    vDepth = ${DISTANCE} / -view.z;
    vGlow = glow * mix(shown, 1.0, formed);
    vTwinkle = 0.65 + 0.35 * sin(time * 2.0 + phase);
    gl_PointSize = mix(size, plain, formed) * vDepth * 6.0 * dpr;
    gl_Position = projectionMatrix * view;
  }`;

// A soft halo, a solid dot and a white centre in one sprite.
const POINT_FRAGMENT = `
  uniform vec3 colour;
  uniform float light;
  uniform float own;
  varying float vGlow;
  varying float vDepth;
  varying float vTwinkle;
  varying vec3 vTint;
  varying float vTinted;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float halo = 0.10 * (1.0 - smoothstep(0.7, 1.0, d));
    float dot = 0.85 * min(1.0, vDepth) * (1.0 - smoothstep(0.34, 0.46, d));
    float centre = 0.45 * (1.0 - smoothstep(0.12, 0.24, d));
    // A point that stands for a device has the colour of its network while the sphere rests.
    vec3 base = mix(colour, vTint, vTinted * own);
    vec3 lit = mix(base, vec3(1.0), centre / (centre + dot + 0.0001));
    gl_FragColor = vec4(lit, (halo + dot + centre) * vTwinkle * light * vGlow);
  }`;

const LINE_VERTEX = `${RIPPLE_GLSL}
  attribute float glow;
  attribute vec3 tint;
  attribute float tinted;
  varying float vGlow;
  varying float vDepth;
  varying vec3 vTint;
  varying float vTinted;
  void main() {
    vTint = tint;
    vTinted = tinted;
    vGlow = glow;
    vec4 view = modelViewMatrix * vec4(rippled(position), 1.0);
    vDepth = ${DISTANCE} / -view.z;
    gl_Position = projectionMatrix * view;
  }`;

const LINE_FRAGMENT = `
  uniform vec3 colour;
  uniform float links;
  uniform float spokes;
  uniform float formed;
  uniform float own;
  varying float vGlow;
  varying float vDepth;
  varying vec3 vTint;
  varying float vTinted;
  void main() {
    gl_FragColor = vec4(mix(colour, vTint, vTinted * own), vGlow * links * mix(spokes, 1.0, formed) * clamp(0.16 + (vDepth - 0.7) * 0.45, 0.0, 1.0));
  }`;

// The ambient field gives places on the screen, which are spread out here to suit their depth.
const AMBIENT_VERTEX = `
  attribute float size;
  attribute float light;
  uniform float dpr;
  varying float vLight;
  void main() {
    vec4 view = modelViewMatrix * vec4(position.xy * (1.0 - position.z / ${DISTANCE}), position.z, 1.0);
    vLight = light;
    gl_PointSize = size * ${DISTANCE} / -view.z * 6.0 * dpr;
    gl_Position = projectionMatrix * view;
  }`;

const AMBIENT_FRAGMENT = `
  uniform vec3 colour;
  uniform float light;
  varying float vLight;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    gl_FragColor = vec4(colour, vLight * light * (1.0 - smoothstep(0.6, 1.0, d)));
  }`;

/** Sets the ambient field's colour, from 0 to 1: the look's own, part of the way to a light grey. */
function mute([r, g, b]: RGB, out: Vector3): void {
  const grey = 225 * 0.45;
  out.set((r * 0.55 + grey) / 255, (g * 0.55 + grey) / 255, (b * 0.55 + grey) / 255);
}

/** How loud one side of a call is, or 0 if that cannot be told: a meter may throw once its audio is closed. */
function read(meter: () => number | undefined): number {
  try {
    return meter() || 0;
  } catch {
    return 0;
  }
}

const POINTS = 1100;
/** How long the sphere takes to go dark, or to come back, when it is drawn from other points. */
const SWAP_S = 0.3;
/** Up to this many lines of a home show in full. More of them show less, down to this share. */
const FEW_SPOKES = 120;
const FAINTEST_SPOKES = 0.8;
/** What to fit until the canvas has a size of its own. */
const UNSIZED = 400;
/** How far in people can zoom, and how much larger the points are then at most. */
export const MOST_ZOOM = 9;
const MOST_GROWN = 2;
/** Zoomed in further than this, the sphere no longer turns by itself. */
const TURNS_UNTIL = 1.05;
/** How far the sphere can be tipped towards or away from the viewer, in radians. */
const MOST_TILT = 1.4;

/** Where the points that stand for something are on the canvas, for writing their names beside them. */
export type Sight = {
  /**
   * Four numbers for each: x and y in CSS pixels from the top left, how near it is from 0 at the back of the
   * sphere to 1 at the front, and its radius in pixels.
   */
  places: Float32Array;
  /** What each stands for, as the layout has it. */
  named: Int32Array;
  nodes: number;
  /** How clearly the sphere shows as the devices of the home, from 0 to 1. Not at all during a call. */
  clear: number;
  zoom: number;
};

export type Orb = {
  setLook(look: Look): void;
  /** Gives how loud each side of a call is, or null when there is none. */
  setMeters(meters: Meters | null): void;
  /**
   * The conversation has mentioned something: forms its shape when it is time for one, or holds it longer.
   * With null any shape goes back to the sphere.
   */
  showShape(id: string | null): void;
  setAccent(accent: RGB): void;
  /**
   * Draws the sphere from the home's devices, or with null from points that stand for nothing. The shapes
   * form from either.
   */
  setMap(map: DeviceMap | null): void;
  /** Fits the picture to the canvas, in CSS pixels. Nothing is drawn while either is 0. */
  resize(width: number, height: number): void;
  /** Zooms in or out by a factor. A call and its shapes show at the full size whatever the zoom. */
  zoomBy(factor: number): void;
  /** Turns the sphere as a drag of this many CSS pixels across and down would. */
  turn(across: number, down: number): void;
  /** Says whether someone is holding the sphere, which then does not turn by itself. */
  hold(held: boolean): void;
  /** Stops for good and gives up the WebGL context. The canvas cannot be used for another orb. */
  dispose(): void;
};

/** What there is without WebGL: it takes every call and draws nothing, so that the rest of the card still works. */
const noOrb = (): Orb => ({
  setLook() {},
  setMeters() {},
  showShape() {},
  setAccent() {},
  setMap() {},
  resize() {},
  zoomBy() {},
  turn() {},
  hold() {},
  dispose() {},
});

/**
 * Draws the sphere in a canvas. With `reducedMotion` nothing moves: each change is one new still picture.
 * Never throws for want of WebGL, but gives an orb that draws nothing.
 */
export function createOrb(
  canvas: HTMLCanvasElement,
  {
    accent,
    reducedMotion,
    shapes,
    map = null,
    onSight,
  }: {
    accent: RGB;
    reducedMotion: boolean;
    shapes: boolean;
    map?: DeviceMap | null;
    /** Told after each picture where the points of the home are in it. */
    onSight?: (sight: Sight) => void;
  },
): Orb {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return noOrb();
  }
  const scene = new Scene();
  const camera = new PerspectiveCamera(50, 1, 0.1, 20);
  camera.position.z = DISTANCE;
  camera.updateMatrixWorld();

  const uniforms = {
    colour: { value: new Vector3() },
    time: { value: 0 },
    ripple: { value: new Vector3() },
    links: { value: 1 },
    light: { value: 1 },
    dpr: { value: 1 },
    // How far a shape has taken over from the sphere, from 0 to 1.
    formed: { value: 0 },
    // How much the lines of the sphere show. Less when there are very many, as in a large home.
    spokes: { value: 1 },
    /** How far the points and lines that have a colour of their own show it, from 0 to 1. */
    own: { value: 0 },
  };
  const material = (vertexShader: string, fragmentShader: string, its: Record<string, IUniform> = uniforms) =>
    new ShaderMaterial({
      uniforms: its,
      vertexShader,
      fragmentShader,
      transparent: true,
      blending: AdditiveBlending,
      depthTest: false,
      depthWrite: false,
    });

  const cloud = generatePoints(POINTS);
  const constellation = createConstellation(cloud.positions, SHAPES);
  const position = new BufferAttribute(constellation.positions, 3).setUsage(DynamicDrawUsage);
  const glow = new BufferAttribute(constellation.glows, 1).setUsage(DynamicDrawUsage);
  // On the sphere a point has the size of what it stands for, and a spare one does not show. In a shape all are alike.
  const size = new BufferAttribute(Float32Array.from(cloud.sizes), 1);
  const shown = new BufferAttribute(new Float32Array(POINTS).fill(1), 1);
  const tint = new BufferAttribute(new Float32Array(POINTS * 3), 3);
  const tinted = new BufferAttribute(new Float32Array(POINTS), 1);
  const pointGeometry = new BufferGeometry()
    .setAttribute('position', position)
    .setAttribute('glow', glow)
    .setAttribute('size', size)
    .setAttribute('plain', new BufferAttribute(cloud.sizes, 1))
    .setAttribute('shown', shown)
    .setAttribute('tint', tint)
    .setAttribute('tinted', tinted)
    .setAttribute('phase', new BufferAttribute(cloud.phases, 1));
  const lineGeometry = new BufferGeometry()
    .setAttribute('position', position)
    .setAttribute('glow', glow)
    .setAttribute('tint', tint)
    .setAttribute('tinted', tinted);
  const randomLines = neighbourEdges(cloud.positions);
  let sphereLines = new BufferAttribute(randomLines, 1);
  lineGeometry.setIndex(sphereLines);
  /** The pairs now drawn: a shape's, or null for the sphere's. */
  let pairs: Uint16Array | null = null;
  /** Room for any shape's, which has no more lines than points. */
  const shapeLines = new BufferAttribute(new Uint16Array(POINTS * 2), 1).setUsage(DynamicDrawUsage);
  function drawLines(next: Uint16Array | null): void {
    pairs = next;
    if (next) {
      (shapeLines.array as Uint16Array).set(next);
      shapeLines.needsUpdate = true;
    }
    lineGeometry.setIndex(next ? shapeLines : sphereLines);
    lineGeometry.setDrawRange(0, (next ?? sphereLines.array).length);
  }

  const lines = new LineSegments(lineGeometry, material(LINE_VERTEX, LINE_FRAGMENT));
  const points = new Points(pointGeometry, material(POINT_VERTEX, POINT_FRAGMENT));
  const sphere = new Group();
  sphere.add(lines, points);

  const start = fitFor(UNSIZED, UNSIZED);
  const ambient = createAmbient(start.box, start.edge);
  const fieldPosition = new BufferAttribute(ambient.positions, 3).setUsage(DynamicDrawUsage);
  const fieldLight = new BufferAttribute(ambient.lights, 1).setUsage(DynamicDrawUsage);
  const fieldGeometry = new BufferGeometry()
    .setAttribute('position', fieldPosition)
    .setAttribute('light', fieldLight)
    .setAttribute('size', new BufferAttribute(ambient.sizes, 1));
  const fieldUniforms = { colour: { value: new Vector3() }, light: { value: 1 }, dpr: { value: 1 } };
  /** How much more the field shows in a small canvas. */
  let fieldShows = 1;
  const field = new Points(fieldGeometry, material(AMBIENT_VERTEX, AMBIENT_FRAGMENT, fieldUniforms));
  scene.add(sphere, field);
  const parts = [lines, points, field];
  // Their bounds are worked out once, and the points move.
  for (const part of parts) part.frustumCulled = false;
  function sendField(): void {
    fieldPosition.needsUpdate = true;
    fieldLight.needsUpdate = true;
    fieldGeometry.setDrawRange(0, ambient.drawn);
  }

  const countPicker = createCountPicker();
  /** How many points of the field this display is good for, and whether the canvas is too small to want them. */
  let enough = FEWEST_POINTS;
  let sparse = true;
  const activity = createActivity();
  const mood = { speaking: false, forming: false, loud: 0 };
  /** What `activity` is told each frame. */
  const now: Now = { voice: 0, mic: 0, thinking: false, free: true };
  /** How loud the two sides of a call are, while there is one. */
  let meters: Meters | null = null;

  let look: Look = 'idle';
  let colour = lookColour(look, accent);
  /** The cloud's own colour, which a shape can change. The field keeps the look's. */
  let cloudColour = colour;
  let { spin, pulse } = LOOK_MOTION[look];
  let dim = 0;
  /** How far through its breathing the sphere is, in radians. */
  let breath = 0;
  let last = 0;
  /** The pending animation frame, or 0 while the sphere is not being drawn. */
  let request = 0;
  let sized = false;
  let disposed = false;
  /** With reduced motion, when the shape showing goes. */
  let leave: ReturnType<typeof setTimeout> | undefined;
  /** With reduced motion, whether a shape is showing. */
  let placed = false;
  /** The map last asked for, to tell a new one from the same again. */
  let mapped = 'null';
  /** A sphere waiting to take the place of the one showing, which first goes dark. */
  let waiting = false;
  let nextLayout: ReturnType<typeof layoutMap> = null;
  /** How much of its light the sphere has while one takes the place of another. */
  let veil = 1;
  /** The layout the sphere is now drawn from. */
  let layout: ReturnType<typeof layoutMap> = null;

  /** How far in people have asked to be, and how far in the picture is. */
  let zoomWant = 1;
  let zoom = 1;
  /** The zoom the camera was last set for. */
  let zoomSet = 1;
  /** How far people have turned the sphere, on top of its own turning. */
  let turnYaw = 0;
  let turnTilt = 0;
  let held = false;
  /** How much of its own turning the sphere keeps, from 0 to 1. */
  let turns = 1;
  /** The tangent of half the camera's angle at no zoom, and the canvas in CSS pixels. */
  let halfView = Math.tan(MathUtils.degToRad(25));
  let canvasWidth = 0;
  let canvasHeight = 0;
  /** The size of a point at no zoom: as the shader wants it, and in CSS pixels. */
  let dotScale = 1;
  let dotPixels = 1;
  const sight: Sight = { places: new Float32Array(POINTS * 4), named: new Int32Array(0), nodes: 0, clear: 0, zoom: 1 };
  const at = new Vector3();

  /** Tells `onSight` where the points of the home now are. */
  function see(): void {
    if (!onSight) return;
    sight.clear = layout ? uniforms.own.value * veil * (1 - uniforms.formed.value) : 0;
    sight.zoom = zoom;
    sight.nodes = layout && sight.clear > 0.01 ? layout.nodes : 0;
    if (layout && sight.nodes) {
      sight.named = layout.named;
      sphere.updateMatrixWorld();
      const scale = sphere.scale.x || 1;
      const grown = Math.min(MOST_GROWN, Math.sqrt(zoom));
      for (let i = 0; i < sight.nodes; i++) {
        at.fromArray(layout.positions, i * 3).applyMatrix4(sphere.matrixWorld);
        const z = at.z;
        at.project(camera);
        sight.places[i * 4] = (at.x * 0.5 + 0.5) * canvasWidth;
        sight.places[i * 4 + 1] = (0.5 - at.y * 0.5) * canvasHeight;
        sight.places[i * 4 + 2] = (z / scale + 1) / 2;
        sight.places[i * 4 + 3] = (layout.sizes[i]! * (DISTANCE / (DISTANCE - z)) * 6 * dotPixels * grown) / 2;
      }
    }
    onSight(sight);
  }

  /** Puts the points of the sphere where a layout has them, or back where they stand for nothing. */
  function rebuild(given: ReturnType<typeof layoutMap>): void {
    layout = given;
    constellation.setHomes(layout?.positions ?? cloud.positions);
    (size.array as Float32Array).set(layout?.sizes ?? cloud.sizes);
    (shown.array as Float32Array).set(layout?.shown ?? new Float32Array(POINTS).fill(1));
    (tint.array as Float32Array).set(layout?.tints ?? new Float32Array(POINTS * 3));
    (tinted.array as Float32Array).set(layout?.tinted ?? new Float32Array(POINTS));
    size.needsUpdate = shown.needsUpdate = tint.needsUpdate = tinted.needsUpdate = position.needsUpdate = true;
    sphereLines = new BufferAttribute(layout?.links ?? randomLines, 1);
    uniforms.spokes.value = layout ? Math.min(1, Math.max(FAINTEST_SPOKES, (2 * FEW_SPOKES) / layout.links.length)) : 1;
    if (pairs === null) drawLines(null);
  }

  const wanted = (): RGB => {
    const tint = constellation.tint;
    return tint ? [...tint] : lookColour(look, accent);
  };

  /** Draws everything as it now is. */
  function draw(): void {
    // How much of its light the latest breath takes away.
    const lost = (dim * (1 - Math.sin(breath))) / 2;
    sphere.scale.setScalar(1 + Math.sin(breath) * pulse + BEAT_SIZE * activity.beat);
    sphere.rotation.set(constellation.tilt + turnTilt, constellation.yaw + turnYaw, 0);
    if (zoomSet !== zoom) {
      zoomSet = zoom;
      camera.fov = MathUtils.radToDeg(2 * Math.atan(halfView / zoom));
      camera.updateProjectionMatrix();
    }
    // Zoomed in, the points are further apart and a little larger, and the drifting ones make way.
    uniforms.dpr.value = dotScale * Math.min(MOST_GROWN, Math.sqrt(zoom));
    if (constellation.pairs !== pairs) drawLines(constellation.pairs);
    const light = constellation.light * (1 - lost) * (1 + BEAT_LIGHT * activity.beat) * veil;
    uniforms.colour.value.set(cloudColour[0] / 255, cloudColour[1] / 255, cloudColour[2] / 255);
    uniforms.ripple.value.set(activity.voice, activity.mic, activity.phase);
    uniforms.links.value = constellation.links * light;
    uniforms.light.value = light;
    mute(colour, fieldUniforms.colour.value);
    fieldUniforms.light.value = (fieldShows * (1 - BREATH_SHARE * lost)) / (zoom * zoom);
    renderer.render(scene, camera);
    see();
  }

  function frame(at: number): void {
    // Asked for first, so that nothing that goes wrong below can stop the loop.
    request = requestAnimationFrame(frame);
    const gap = Math.max(at - last, 0) / 1000;
    const dt = Math.min(gap, 0.1);
    last = at;

    const motion = LOOK_MOTION[look];
    spin += (motion.spin - spin) * ease(dt);
    pulse += (motion.pulse - pulse) * ease(dt);
    dim += ((motion.dim ?? 0) - dim) * ease(dt);
    breath += motion.rate * dt;
    uniforms.time.value += dt;

    // One sphere takes the place of another in the dark, unless a shape hides the change anyway.
    if (waiting && (veil < 0.02 || !constellation.resting)) {
      rebuild(nextLayout);
      waiting = false;
    }
    veil = Math.min(1, Math.max(0, veil + (waiting ? -dt : dt) / SWAP_S));
    const shaped = constellation.phase !== 'sphere' && constellation.phase !== 'exiting';
    uniforms.formed.value += ((shaped ? 1 : 0) - uniforms.formed.value) * (1 - Math.exp(-5 * dt));
    // The colours of the networks show on the sphere at rest, and give way to a call's and a shape's.
    uniforms.own.value += ((look === 'idle' && !shaped ? 1 : 0) - uniforms.own.value) * (1 - Math.exp(-5 * dt));

    // A call and its shapes show at the full size. The sphere at rest shows as far in as people asked.
    const zoomTo = look === 'idle' && !shaped ? zoomWant : 1;
    zoom += (zoomTo - zoom) * (1 - Math.exp(-10 * dt));
    if (Math.abs(zoomTo - zoom) < 0.001) zoom = zoomTo;
    const own = held || zoomWant > TURNS_UNTIL ? 0 : 1;
    turns += (own - turns) * ease(dt);
    // Left alone at no zoom, it stands up straight again.
    if (own) turnTilt -= turnTilt * ease(dt);

    const moving = !constellation.resting;
    constellation.step(gap, spin * turns);
    if (moving) position.needsUpdate = true;
    glow.needsUpdate = true;

    now.voice = look === 'speaking' ? read(() => meters?.voice()) : 0;
    now.mic = look === 'hearing' ? read(() => meters?.mic()) : 0;
    now.thinking = look === 'thinking';
    now.free = constellation.resting;
    activity.step(dt, now);

    mood.speaking = look === 'speaking';
    mood.loud = activity.loud;
    mood.forming = constellation.phase === 'entering' || constellation.phase === 'morphing';
    ambient.step(gap, mood);
    sendField();
    const next = sparse ? null : countPicker(gap * 1000);
    if (next !== null) ambient.setCount((enough = next));

    colour = stepColour(colour, lookColour(look, accent), dt);
    cloudColour = stepColour(cloudColour, wanted(), dt);
    draw();
  }

  const seen = () => !disposed && sized && !document.hidden;

  /** With reduced motion: one picture of how things are, with nothing on its way in or out. */
  function still(): void {
    if (!reducedMotion || !seen()) return;
    colour = lookColour(look, accent);
    cloudColour = wanted();
    pulse = 0;
    uniforms.formed.value = placed ? 1 : 0;
    uniforms.own.value = look === 'idle' && !placed ? 1 : 0;
    zoom = look === 'idle' && !placed ? zoomWant : 1;
    draw();
  }

  /** Draws while there is anything to see, and rests while there is not. */
  function wake(): void {
    if (reducedMotion) return still();
    const on = seen();
    if (on === (request !== 0)) return;
    if (on) {
      last = performance.now();
      request = requestAnimationFrame(frame);
    } else {
      // On return the points finish on their way back to the sphere.
      constellation.end();
      cancelAnimationFrame(request);
      request = 0;
    }
  }

  /** Shows a shape, or the sphere, with no morph. A shape goes by itself, as it would with one. */
  function place(id: string | null): void {
    clearTimeout(leave);
    placed = id !== null;
    constellation.place(id);
    position.needsUpdate = true;
    if (id !== null) leave = setTimeout(() => place(null), AFTER_WORD_S * 1000);
    still();
  }

  const orb: Orb = {
    setLook(next) {
      if (disposed) return;
      look = next;
      // What a call shows is drawn for the whole sphere.
      if (look !== 'idle') zoomWant = 1;
      constellation.setSpeaking(look === 'speaking');
      // The user has cut in, so what the voice had still to show is out of date.
      if (look === 'hearing') constellation.dropWaiting();
      still();
    },
    setMeters(next) {
      if (!disposed) meters = next;
    },
    showShape(id) {
      if (disposed || !shapes) return;
      if (id !== null && !SHAPES.some((shape) => shape.id === id)) return;
      if (reducedMotion) place(id);
      else if (id === null) constellation.end();
      // Nothing forms while nobody could see it.
      else if (request) constellation.cue(id, true);
    },
    setAccent(next) {
      if (disposed) return;
      accent = next;
      still();
    },
    setMap(given) {
      if (disposed) return;
      const wanted = isDeviceMap(given) ? given : null;
      const key = JSON.stringify(wanted);
      if (key === mapped) return;
      mapped = key;
      nextLayout = wanted && layoutMap(wanted, POINTS);
      waiting = request !== 0;
      if (waiting) return;
      // Nothing is moving, so there is no going dark first.
      rebuild(nextLayout);
      if (reducedMotion && !placed) place(null);
    },
    resize(width, height) {
      if (disposed) return;
      sized = width > 0 && height > 0;
      if (sized) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height, false);
        const { radius, box, edge, ...fit } = fitFor(width, height);
        dotScale = dpr * fit.dot;
        dotPixels = fit.dot;
        canvasWidth = width;
        canvasHeight = height;
        fieldUniforms.dpr.value = dpr * fit.fieldDot;
        fieldShows = fit.field;
        camera.aspect = width / height;
        halfView = height / (2 * radius * DISTANCE);
        zoomSet = zoom;
        camera.fov = MathUtils.radToDeg(2 * Math.atan(halfView / zoom));
        camera.updateProjectionMatrix();
        ambient.resize(box, edge);
        if (sparse !== fit.sparse) {
          sparse = fit.sparse;
          ambient.setCount(sparse ? FEWEST_POINTS : enough);
        }
        sendField();
        // A change of size clears the canvas, and the next frame is too late to hide that.
        if (request) draw();
      }
      wake();
    },
    zoomBy(factor) {
      if (disposed || !(factor > 0) || !Number.isFinite(factor)) return;
      zoomWant = Math.min(MOST_ZOOM, Math.max(1, zoomWant * factor));
      still();
    },
    turn(across, down) {
      if (disposed || !Number.isFinite(across) || !Number.isFinite(down)) return;
      // The front of the sphere goes with the finger.
      const perPixel = (2 * DISTANCE * halfView) / (zoom * Math.max(1, canvasHeight));
      turnYaw += across * perPixel;
      turnTilt = Math.min(MOST_TILT, Math.max(-MOST_TILT, turnTilt + down * perPixel));
      still();
    },
    hold(next) {
      held = next;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(request);
      request = 0;
      clearTimeout(leave);
      document.removeEventListener('visibilitychange', wake);
      meters = null;
      for (const part of parts) {
        part.geometry.dispose();
        part.material.dispose();
      }
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
  document.addEventListener('visibilitychange', wake);
  orb.setMap(map);
  orb.resize(canvas.clientWidth, canvas.clientHeight);
  return orb;
}
