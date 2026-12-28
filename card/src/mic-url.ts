/** Where the microphone worklet is loaded from. */

/** The bundled code of mic-worklet.ts, put here by bundle.mjs so that the card is a single file. */
declare const MIC_WORKLET_SOURCE: string;

/** A new URL for `audioWorklet.addModule`. Revoke it once the module has loaded. */
export function micWorkletUrl(): string {
  return URL.createObjectURL(new Blob([MIC_WORKLET_SOURCE], { type: 'text/javascript' }));
}
