/** Everything the card says to people, in one place so that it can be translated. */
import type { CallPhase } from './callphase';

export const PHASE_LABELS: Record<CallPhase, string> = {
  connecting: 'Connecting',
  ready: 'Connected, start talking',
  hearing: 'Listening',
  thinking: 'Thinking',
  speaking: 'Speaking',
  working: 'Working',
};

export const TEXT = {
  name: 'Constellation',
  description: 'Talk to your home',
  idle: 'Tap to talk',
  /** What a tap on the sphere does, for screen readers. */
  start: 'Start a call',
  end: 'End the call',
  /** On the button that shows where to tap. */
  talk: 'Talk',
  hangUp: 'End call',
  /** Under a sphere that can be looked round. */
  explore: 'Tap to talk. Scroll or pinch to zoom in, drag to turn.',
  /** What the points in the middle of the sphere are called. */
  home: 'Home Assistant',
  sharedHub: 'Smaller groups',
};

/** The networks the devices of the sphere are on, by the number the integration sends for each. */
export const PROTOCOLS: Record<number, string> = {
  1: 'Zigbee',
  2: 'Z-Wave',
  3: 'Wi-Fi and Ethernet',
  4: 'Bluetooth',
  5: 'Thread and Matter',
};

const REPOSITORY = 'https://github.com/ajachierno/ha-constellation';
export const DOCUMENTATION = `${REPOSITORY}#readme`;

/** Where a message can send people. `inside` is a page of Home Assistant, which only administrators can open. */
export const LINKS = {
  integrations: { label: 'Open the integrations page', href: '/config/integrations/dashboard', inside: true },
  settings: { label: 'Open the Constellation settings', href: '/config/integrations/integration/constellation', inside: true },
  microphone: { label: 'How to fix this', href: `${REPOSITORY}#microphone`, inside: false },
};

export type Message = { text: string; link?: keyof typeof LINKS };

/** Why there is no call: the reasons Home Assistant gives, those of `startCall`, and those of the card. */
export const MESSAGES: Record<string, Message> = {
  // Before a call.
  not_configured: { text: 'Constellation is not set up', link: 'integrations' },
  not_allowed: { text: 'Calls are limited to administrators' },
  insecure: { text: 'The microphone needs a secure (https) connection', link: 'microphone' },
  no_mic_api: { text: 'This browser has no microphone access', link: 'microphone' },

  // A call that did not start.
  mic_refused: { text: 'Microphone access was refused', link: 'microphone' },
  no_mic: { text: 'No microphone was found. Connect one and try again.' },
  mic_failed: { text: 'The microphone could not be started. Close other apps that use it and try again.' },
  audio_blocked: { text: 'The browser did not let the sound start. Tap to try again.' },
  too_many_requests: { text: 'A call started only just now, or too many are running. Try again in a moment.' },

  // A call that ended.
  max_length: { text: 'The call reached the longest time allowed. Tap to start another.' },
  silence: { text: 'Nobody spoke for a while, so the call ended. Tap to start another.' },
  daily_limit: { text: 'The call minutes for today are used up. Try again tomorrow, or ask an administrator to raise the limit.' },
  key_rejected: { text: 'OpenRouter did not accept the saved key. An administrator has to enter a new one.', link: 'settings' },
  no_realtime_access: {
    text: 'The OpenRouter key has no access to live voice models. An administrator has to enter one that does.',
    link: 'settings',
  },
  no_balance: { text: 'The OpenRouter account is out of credit. Add credit at openrouter.ai and try again.' },
  unreachable: { text: 'Home Assistant could not get through to OpenRouter. Check the internet connection, or try again later.' },
  busy: { text: 'OpenRouter is busy right now. Try again in a moment.' },
  upstream_closed: { text: 'OpenRouter ended the call. Tap to start another.' },
  stopped: { text: 'Home Assistant stopped the call. Try again in a moment.' },
  replaced: { text: 'Another call started on this screen, so this one ended.' },
  no_audio: { text: 'No sound came from this device for a while. Keep the page open during a call, and tap to try again.' },
  mic_lost: { text: 'The microphone stopped working. Check it, then tap to try again.' },
  connection_lost: { text: 'The connection to Home Assistant was lost. Try again once it is back.' },
  failed: { text: 'Something went wrong with the call. Tap to try again.' },
  broken: { text: 'Something went wrong in this card. Reload the page to try again.' },
};

/** The message for a reason, or a general one for a reason that is not known here. */
export const messageFor = (reason: string): Message => (Object.hasOwn(MESSAGES, reason) && MESSAGES[reason]) || MESSAGES.failed!;

export const SETTINGS = {
  title: 'Title',
  accent: 'Colour of the sphere',
  size: 'Size',
  shapes: 'Form shapes from the words of a reply',
  sounds: 'Sounds',
  background: 'Background',
  backgrounds: { black: 'Black', theme: 'Colour of the theme' },
  explore: 'Zoom in and turn the sphere, with the names of your devices',
  sphere: 'What the sphere is drawn from',
  spheres: {
    auto: 'As set for the integration',
    integration: 'Your devices, by integration',
    room: 'Your devices, by room',
    network: 'Your devices, by network',
    paths: 'Your devices, by network, real paths only',
  },
  sizes: { small: 'Small', medium: 'Medium', large: 'Large', xlarge: 'Extra large' },
  volumes: { off: 'Off', low: 'Low', medium: 'Medium', high: 'High' },
  accentByName: 'The visual editor only takes a colour as red, green and blue. Use the code editor for any other.',
  notOneOf: (name: string, options: readonly string[]) => `"${name}" has to be one of: ${options.join(', ')}`,
};
