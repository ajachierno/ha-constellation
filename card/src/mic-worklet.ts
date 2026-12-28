/** Runs on the audio thread: posts the microphone as 24 kHz PCM chunks. */
import { createEncoder } from './audio';

declare const sampleRate: number;
declare class AudioWorkletProcessor {
  readonly port: { postMessage(message: unknown, transfer: ArrayBuffer[]): void };
}
declare function registerProcessor(name: string, processor: new () => AudioWorkletProcessor): void;

registerProcessor(
  'mic',
  class extends AudioWorkletProcessor {
    encode = createEncoder(sampleRate);

    process(inputs: Float32Array[][]): boolean {
      const channel = inputs[0]?.[0];
      if (channel) for (const chunk of this.encode(channel)) this.port.postMessage(chunk, [chunk]);
      return true;
    }
  },
);
