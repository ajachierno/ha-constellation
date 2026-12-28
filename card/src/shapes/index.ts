/** The library, by family. To add a shape, write its file and list it here. */
import { arrowDown } from './arrow-down';
import { arrowUp } from './arrow-up';
import { battery } from './battery';
import { blinds } from './blinds';
import { bluetooth } from './bluetooth';
import { brain } from './brain';
import { broom } from './broom';
import { browser } from './browser';
import { bulb } from './bulb';
import { calendar } from './calendar';
import { camera } from './camera';
import { car } from './car';
import { cart } from './cart';
import { chart } from './chart';
import { check } from './check';
import { clapperboard } from './clapperboard';
import { clock } from './clock';
import { cloud } from './cloud';
import { coffee } from './coffee';
import { computer } from './computer';
import { dimmer } from './dimmer';
import { document } from './document';
import { doorSensor } from './door-sensor';
import { doorbell } from './doorbell';
import { drone } from './drone';
import { drop } from './drop';
import { envelope } from './envelope';
import { fan } from './fan';
import { fireworks } from './fireworks';
import { fish } from './fish';
import { garageDoor } from './garage-door';
import { gauge } from './gauge';
import { gear } from './gear';
import { gift } from './gift';
import { handshake } from './handshake';
import { heart } from './heart';
import { hourglass } from './hourglass';
import { house } from './house';
import { humidifier } from './humidifier';
import { key } from './key';
import { lightning } from './lightning';
import { lock } from './lock';
import { magnifier } from './magnifier';
import { megaphone } from './megaphone';
import { moon } from './moon';
import { motionSensor } from './motion-sensor';
import { note } from './note';
import { outlet } from './outlet';
import { parcel } from './package';
import { paperPlane } from './paper-plane';
import { phone } from './phone';
import { pin } from './pin';
import { play } from './play';
import { priceTag } from './price-tag';
import { printer } from './printer';
import { question } from './question';
import { raincloud } from './raincloud';
import { rf433 } from './rf-433';
import { robot } from './robot';
import { rocket } from './rocket';
import { scene } from './scene';
import type { Shape } from './shape';
import { shield } from './shield';
import { siren } from './siren';
import { smokeDetector } from './smoke-detector';
import { snowflake } from './snowflake';
import { speaker } from './speaker';
import { star } from './star';
import { sun } from './sun';
import { sunrise } from './sunrise';
import { lightSwitch } from './switch';
import { tablet } from './tablet';
import { thermometer } from './thermometer';
import { thread } from './thread';
import { trophy } from './trophy';
import { tv } from './tv';
import { vacuum } from './vacuum';
import { valve } from './valve';
import { warning } from './warning';
import { wifi } from './wifi';
import { wrench } from './wrench';
import { zigbee } from './zigbee';

export const SHAPES: readonly Shape[] = [
  ...[parcel, priceTag, cart],
  ...[clock, calendar, hourglass, sunrise, moon],
  ...[sun, raincloud, snowflake, thermometer],
  ...[house, tablet, bulb, lock, camera, drop],
  // The other kinds of device in a house.
  ...[lightSwitch, dimmer, outlet, fan, speaker, vacuum, blinds, valve, garageDoor],
  ...[siren, motionSensor, doorSensor, smokeDetector, humidifier, doorbell, scene, fish],
  ...[wrench, gear, computer, browser, printer, battery, wifi, shield, key, robot],
  ...[envelope, phone],
  ...[play, clapperboard, tv, note, megaphone],
  ...[chart, gauge, arrowUp, arrowDown, magnifier, document, cloud, brain],
  // The ways that devices talk to each other. Wi-Fi is with the network.
  ...[zigbee, bluetooth, thread, rf433],
  ...[check, trophy, star, heart],
  ...[warning, question],
  ...[car, drone, pin],
  // The scenes, which tell a short story.
  ...[rocket, paperPlane, coffee, fireworks, gift, lightning, broom, handshake],
];
