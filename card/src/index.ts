/** Registers the card with the browser and with the dashboard's card picker. */
import { ConstellationCard } from './card';
import { DOCUMENTATION, TEXT } from './strings';

// The build test takes the microphone worklet out of the built file through this.
export { micWorkletUrl } from './mic-url';

type CustomCard = { type: string; name: string; description: string; preview: boolean; documentationURL: string };
declare global {
  interface Window {
    customCards?: CustomCard[];
  }
}

const TYPE = 'constellation-card';

// The file can be loaded twice, such as from the old and the new address after an update.
if (!customElements.get(TYPE)) customElements.define(TYPE, ConstellationCard);

window.customCards ??= [];
if (!window.customCards.some(({ type }) => type === TYPE)) {
  window.customCards.push({
    type: TYPE,
    name: TEXT.name,
    description: TEXT.description,
    preview: true,
    documentationURL: DOCUMENTATION,
  });
}
