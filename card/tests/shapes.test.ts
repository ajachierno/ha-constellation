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
  ...['3d-printer', 'abacus', 'abc-blocks', 'accordion', 'acorn', 'air-conditioner', 'air-fryer', 'air-purifier', 'air-quality', 'airplane'],
  ...['alarm-clock', 'alarm-panel', 'alien', 'ambulance', 'american-football', 'amplifier', 'anchor', 'ant', 'antenna', 'anvil'],
  ...['apple', 'apron', 'arrow-down', 'arrow-up', 'asteroid', 'astronaut', 'at-sign', 'atm', 'atom', 'aurora'],
  ...['avalanche', 'avocado', 'axe', 'baby', 'backpack', 'bacon', 'badminton', 'bagel', 'bagpipes', 'ballet-shoes'],
  ...['balloon', 'ballot-box', 'bamboo', 'banana', 'bandage', 'banjo', 'bank', 'bar-chart', 'barcode', 'barn'],
  ...['barometer', 'baseball', 'basket', 'basketball', 'bat', 'bathtub', 'baton', 'battery', 'beach', 'beach-ball'],
  ...['beach-umbrella', 'beaker', 'beanie', 'bear', 'beaver', 'bed', 'bee', 'beehive', 'beer', 'bell'],
  ...['bell-pepper', 'belt', 'bicycle', 'binder', 'binoculars', 'bird', 'bird-feeder', 'bird-house', 'bitcoin', 'black-hole'],
  ...['blanket', 'blender', 'blinds', 'blizzard', 'blood-drop', 'blood-pressure', 'blueberry', 'bluetooth', 'boarding-pass', 'boat'],
  ...['boiler', 'bone', 'bonsai', 'book', 'bookmark', 'bookshelf', 'boot', 'bottle', 'bouquet', 'bow-and-arrow'],
  ...['bow-tie', 'bowl', 'bowling', 'boxing-glove', 'brain', 'bread', 'breaking-news', 'bridge', 'briefcase', 'broccoli'],
  ...['broom', 'browser', 'bucket', 'bug', 'bulb', 'bull', 'bulldozer', 'bunsen-burner', 'burger', 'burrito'],
  ...['bus', 'bus-stop', 'butter', 'butterfly', 'cabin', 'cable-car', 'cactus', 'cake', 'calculator', 'calendar'],
  ...['camel', 'camera', 'campfire', 'can-opener', 'candle', 'candlestick-chart', 'candy', 'candy-cane', 'cannon', 'canoe'],
  ...['canyon', 'cap', 'capitol', 'car', 'car-battery', 'car-key', 'car-wash', 'carabiner', 'carbon-monoxide', 'carrot'],
  ...['cart', 'cash', 'cash-register', 'cassette', 'castle', 'cat', 'catapult', 'caterpillar', 'cauldron', 'cave'],
  ...['cd', 'ceiling-fan', 'ceiling-light', 'cello', 'cement-mixer', 'chair', 'champagne', 'chandelier', 'chart', 'check'],
  ...['checkbox', 'cheese', 'chef-hat', 'cherry', 'chess', 'chicken', 'chicken-wing', 'chili', 'chip', 'chocolate-bar'],
  ...['christmas-tree', 'church', 'circuit', 'circus-tent', 'clap', 'clapperboard', 'clarinet', 'clipboard', 'cloche', 'clock'],
  ...['clothesline', 'cloud', 'coat', 'coat-rack', 'cobweb', 'cocktail', 'coconut', 'code-brackets', 'coffee', 'coffee-maker'],
  ...['coin', 'colander', 'colosseum', 'comet', 'compass', 'compost-bin', 'computer', 'computer-mouse', 'contact-card', 'contract'],
  ...['convertible', 'cookie', 'cooking-pot', 'corkscrew', 'corn', 'courthouse', 'cow', 'cowboy-hat', 'crab', 'crane'],
  ...['crayon', 'credit-card', 'crescent-star', 'crib', 'cricket', 'crocodile', 'croissant', 'cross', 'crosswalk', 'crow'],
  ...['crown', 'cruise-ship', 'crutches', 'crystal-ball', 'cupcake', 'cupid-arrow', 'curling-stone', 'cursor', 'curtain', 'cutlery'],
  ...['cutting-board', 'daisy', 'dartboard', 'database', 'deer', 'defibrillator', 'departures-board', 'desert', 'desk', 'detective'],
  ...['diamond', 'dice', 'dictionary', 'dimmer', 'dinosaur', 'diploma', 'disco-ball', 'dishwasher', 'diya', 'dna'],
  ...['document', 'dog', 'dolphin', 'donkey', 'donut', 'door', 'door-sensor', 'doorbell', 'doormat', 'download'],
  ...['dragon', 'dragonfly', 'drawer', 'dreidel', 'dress', 'drill', 'drizzle', 'drone', 'drop', 'drought'],
  ...['drum', 'dryer', 'duck', 'dumbbell', 'dumpling', 'e-reader', 'eagle', 'ear', 'earbuds', 'earrings'],
  ...['earthquake', 'easel', 'easter-egg', 'eclipse', 'egg', 'electric-meter', 'elephant', 'engine', 'envelope', 'equation'],
  ...['eraser', 'euro', 'ev-charger', 'excavator', 'exchange', 'exclamation', 'eye', 'eye-chart', 'face-mask', 'factory'],
  ...['fairy', 'family', 'fan', 'faucet', 'fence', 'fern', 'ferris-wheel', 'ferry', 'filing-cabinet', 'film-reel'],
  ...['fingerprint', 'fire-helmet', 'fire-truck', 'fireplace', 'firewall', 'fireworks', 'first-aid', 'fish', 'fishing-rod', 'flag'],
  ...['flame', 'flamingo', 'flashlight', 'flask', 'flexed-arm', 'flood', 'floodlight', 'floor-lamp', 'floppy-disk', 'flower'],
  ...['flute', 'fly', 'fog', 'folder', 'foot', 'footprints', 'forest', 'forklift', 'fossil', 'fox'],
  ...['fridge', 'fries', 'frisbee', 'frog', 'frost', 'frying-pan', 'fuel-pump', 'funnel', 'furnace', 'fuse-box'],
  ...['galaxy', 'game-controller', 'garage-door', 'garbage-truck', 'garlic', 'gas-meter', 'gate', 'gauge', 'gavel', 'gear'],
  ...['generator', 'ghost', 'gift', 'gingerbread', 'giraffe', 'glass-break', 'glasses', 'globe', 'gloves', 'glue'],
  ...['goat', 'gold-bars', 'goldfish-bowl', 'golf', 'goose', 'gorilla', 'gps', 'graduation-cap', 'grapes', 'grater'],
  ...['greenhouse', 'grill', 'guitar', 'gymnastics-rings', 'gyroscope', 'hail', 'hammer', 'hammock', 'hamster', 'hand'],
  ...['handbag', 'handcuffs', 'handshake', 'hanger', 'hard-drive', 'hard-hat', 'harmonica', 'harp', 'hashtag', 'hat'],
  ...['headphones', 'hearing-aid', 'heart', 'heartbeat', 'heat-pump', 'heat-wave', 'hedgehog', 'helicopter', 'high-heel', 'highlighter'],
  ...['hiking-boot', 'hockey', 'hologram', 'honey-jar', 'hoodie', 'horse', 'horseshoe', 'hose', 'hospital', 'hospital-bed'],
  ...['hot-air-balloon', 'hot-dog', 'hot-tub', 'hotel', 'hourglass', 'house', 'house-price', 'houseplant', 'hovercraft', 'humidifier'],
  ...['humidity-sensor', 'hummingbird', 'hurricane', 'ice-cream', 'ice-cube', 'ice-pack', 'ice-skate', 'iceberg', 'icicle', 'igloo'],
  ...['inbox', 'infinity', 'info', 'inhaler', 'iron', 'ironing-board', 'island', 'ivy', 'jack', 'jacket'],
  ...['jam-jar', 'jeep', 'jellyfish', 'jester-hat', 'jet-ski', 'joystick', 'juice-box', 'jump-rope', 'kangaroo', 'karate-belt'],
  ...['kayak', 'kettle', 'key', 'keyboard', 'keypad', 'kidneys', 'kite', 'kiwi', 'knife', 'knight-helmet'],
  ...['koala', 'ladder', 'ladle', 'ladybug', 'lake', 'lamp', 'landslide', 'lantern', 'laptop', 'laser'],
  ...['laugh', 'laundry-basket', 'lawn-mower', 'leaf', 'leak-sensor', 'lemon', 'library', 'license-plate', 'light-sensor', 'light-strip'],
  ...['lighthouse', 'lightning', 'limousine', 'link', 'lion', 'liver', 'lizard', 'llama', 'loading-spinner', 'lobster'],
  ...['lock', 'locker', 'log', 'lollipop', 'lottery', 'lotus', 'love-letter', 'lunchbox', 'lungs', 'magazine'],
  ...['magic-lamp', 'magic-wand', 'magnet', 'magnifier', 'mailbox', 'map', 'maracas', 'marker', 'measuring-cup', 'medal'],
  ...['megaphone', 'menorah', 'menu', 'mermaid', 'meteor', 'metronome', 'microphone', 'microscope', 'microwave', 'milk-carton'],
  ...['minus', 'mirror', 'mistletoe', 'mittens', 'mixer', 'mixing-desk', 'molecule', 'money-bag', 'monitor', 'monkey'],
  ...['monorail', 'moon', 'moon-lander', 'moon-phases', 'moose', 'mop', 'mosque', 'mosquito', 'motion-sensor', 'motorcycle'],
  ...['mountain', 'mouse', 'mouth', 'mug', 'museum', 'mushroom', 'name-badge', 'napkin', 'necklace', 'nest-egg'],
  ...['newspaper', 'night-light', 'noodle-bowl', 'nose', 'note', 'notebook', 'nuclear', 'nut-and-bolt', 'observatory', 'octopus'],
  ...['oil-barrel', 'oil-can', 'onion', 'orange', 'orbit', 'org-chart', 'ornament', 'outlet', 'oven', 'oven-mitt'],
  ...['overcast', 'owl', 'package', 'pagoda', 'paint-roller', 'paintbrush', 'palette', 'palm-tree', 'pancakes', 'panda'],
  ...['pants', 'paper-plane', 'paper-shredder', 'paperclip', 'parachute', 'parking', 'parking-meter', 'parrot', 'partly-cloudy', 'party-popper'],
  ...['passport', 'password', 'paw', 'peace', 'peach', 'peacock', 'pear', 'pen', 'pencil', 'pendulum'],
  ...['penguin', 'pepper-mill', 'percent', 'periodic-table', 'person', 'petri-dish', 'phone', 'pi', 'piano', 'pickup-truck'],
  ...['picnic-table', 'picture-frame', 'pie', 'pie-chart', 'pig', 'piggy-bank', 'pill', 'pillow', 'pin', 'pinata'],
  ...['pine-cone', 'pine-tree', 'pineapple', 'ping-pong', 'pipe', 'pirate-hat', 'pirate-ship', 'pizza', 'planet', 'plate'],
  ...['play', 'playing-cards', 'plug', 'plunger', 'plus', 'podcast', 'podium', 'podium-winners', 'police-badge', 'police-car'],
  ...['pollen', 'pond', 'pool', 'pool-ball', 'pool-pump', 'popcorn', 'popsicle', 'postcard', 'potato', 'potion'],
  ...['pottery', 'pound', 'power-button', 'power-strip', 'prayer-hands', 'presence-sensor', 'presentation', 'pretzel', 'price-tag', 'printer'],
  ...['prism', 'projector', 'protest-sign', 'protractor', 'pruning-shears', 'pumpkin', 'punching-bag', 'puzzle', 'pyramid', 'qr-code'],
  ...['question', 'quill', 'quote', 'rabbit', 'raccoon', 'race-car', 'racing-flag', 'radiator', 'radio', 'radio-telescope'],
  ...['rain-gauge', 'rainbow', 'raincloud', 'rake', 'receipt', 'recycle', 'reindeer', 'remote-control', 'report-card', 'rf-433'],
  ...['ribbon', 'rice-bowl', 'ring', 'river', 'road', 'road-sign', 'robot', 'robot-mower', 'rocket', 'roller-coaster'],
  ...['roller-skate', 'rollerblade', 'rolling-pin', 'rose', 'roundabout', 'route', 'router', 'rover', 'rubber-stamp', 'rug'],
  ...['rugby-ball', 'ruler', 'runner', 'rv', 'sad-face', 'safe', 'sailboat', 'salad', 'salt-shaker', 'sandal'],
  ...['sandcastle', 'sandwich', 'santa-hat', 'satellite', 'satellite-dish', 'sausage', 'saw', 'saxophone', 'scale', 'scales-of-justice'],
  ...['scarecrow', 'scarf', 'scene', 'school', 'school-bus', 'scissors', 'scooter', 'scoreboard', 'scorpion', 'screwdriver'],
  ...['scroll', 'sculpture', 'sd-card', 'seahorse', 'seal', 'seat-belt', 'security-camera', 'seedling', 'seesaw', 'server'],
  ...['set-square', 'sewing-machine', 'shamrock', 'shark', 'shed', 'sheep', 'sheet-music', 'shell', 'shield', 'shirt'],
  ...['shoe', 'shopping-bag', 'shopping-list', 'shorts', 'shovel', 'shower', 'shrimp', 'signpost', 'siren', 'skateboard'],
  ...['ski', 'skull', 'skyscraper', 'sled', 'sleep', 'sleeping-bag', 'sleet', 'sleigh', 'slide', 'slider'],
  ...['slow-cooker', 'smart-speaker', 'smartwatch', 'smile', 'smoke-detector', 'smoothie', 'snail', 'snake', 'snow-globe', 'snowboard'],
  ...['snowflake', 'snowman', 'snowmobile', 'soap', 'soccer-ball', 'socks', 'soda-can', 'sofa', 'solar-panel', 'solar-system'],
  ...['soup', 'space-shuttle', 'space-station', 'spaghetti', 'spam', 'spatula', 'speaker', 'speech-bubble', 'speed-camera', 'speedboat'],
  ...['speedometer', 'spell-book', 'spider', 'spine', 'sponge', 'spotlight', 'spray-bottle', 'sprinkler', 'squirrel', 'stadium'],
  ...['stairs', 'stapler', 'star', 'star-of-david', 'star-pattern', 'starfish', 'statue', 'steak', 'steering-wheel', 'stethoscope'],
  ...['sticky-note', 'stocking', 'stomach', 'stop-sign', 'stopwatch', 'store', 'stove', 'strawberry', 'submarine', 'subway'],
  ...['suitcase', 'sump-pump', 'sun', 'sunflower', 'sunglasses', 'sunrise', 'sunset', 'superhero-cape', 'surfboard', 'sushi'],
  ...['swan', 'sweater', 'swimmer', 'swimsuit', 'swing', 'switch', 'sword', 'sync', 'syringe', 'tablet'],
  ...['taco', 'tambourine', 'tape', 'tape-measure', 'target', 'tax-form', 'taxi', 'teapot', 'teddy-bear', 'telescope'],
  ...['temperature-sensor', 'temple', 'tennis', 'tent', 'test-tube', 'theatre-masks', 'thermometer', 'thermos', 'thermostat', 'thought-bubble'],
  ...['thread', 'thumbs-down', 'thumbs-up', 'thunderstorm', 'ticker', 'ticket', 'tide', 'tie', 'tiger', 'tire'],
  ...['tissue-box', 'toaster', 'toggle', 'toilet', 'toilet-paper', 'toll-booth', 'tomato', 'tombstone', 'tongs', 'toolbox'],
  ...['tooth', 'toothbrush', 'top-hat', 'torch', 'tornado', 'tow-truck', 'towel', 'tractor', 'traffic-cone', 'traffic-light'],
  ...['train', 'tram', 'trampoline', 'translate', 'trash-can', 'treasure-chest', 'treasure-map', 'tree', 'trophy', 'trowel'],
  ...['truck', 'trumpet', 'tsunami', 'tulip', 'tuning-fork', 'turkey', 'turntable', 'turtle', 'tv', 'tweezers'],
  ...['ufo', 'ukulele', 'umbrella', 'unicorn', 'unicycle', 'upload', 'usb', 'uv-index', 'vacuum', 'valve'],
  ...['van', 'vase', 'vent', 'vinyl-record', 'violin', 'virus', 'vitamins', 'volcano', 'volleyball', 'vpn'],
  ...['vr-headset', 'waffle', 'wagon', 'wallet', 'wardrobe', 'warning', 'washing-machine', 'water-cooler', 'water-glass', 'water-heater'],
  ...['water-meter', 'waterfall', 'watering-can', 'watermelon', 'wave', 'waving-hand', 'weather-vane', 'webcam', 'wedding-cake', 'whale'],
  ...['wheat', 'wheelbarrow', 'wheelchair', 'whisk', 'whistle', 'whiteboard', 'wifi', 'wildfire', 'wind', 'wind-sock'],
  ...['wind-turbine', 'windmill', 'window', 'window-sensor', 'wine-glass', 'wink', 'witch-hat', 'wizard-hat', 'wok', 'wolf'],
  ...['world-clock', 'world-map', 'worm', 'wreath', 'wrench', 'wristwatch', 'x-ray', 'xylophone', 'yarn', 'yen'],
  ...['yin-yang', 'yo-yo', 'yoga', 'zebra', 'zigbee', 'zodiac'],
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
