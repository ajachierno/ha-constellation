/**
 * Builds the card into the single file that the integration serves. The same
 * source must give the same bytes on any machine, as CI compares the result
 * with the committed file.
 */
import { build } from 'esbuild';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const output = new URL('../custom_components/constellation/frontend/constellation-card.js', import.meta.url);

const shared = { absWorkingDir: here, bundle: true, minify: true, write: false, target: 'es2022', legalComments: 'none' };

/** The card as a string. */
export async function bundle() {
  // The worklet is loaded by itself on the audio thread, so it is built first and carried as text.
  const worklet = await build({ ...shared, entryPoints: ['src/mic-worklet.ts'], format: 'iife' });
  const card = await build({
    ...shared,
    entryPoints: ['src/index.ts'],
    format: 'esm',
    banner: { js: '/* Constellation dashboard card. MIT License. */' },
    define: { MIC_WORKLET_SOURCE: JSON.stringify(worklet.outputFiles[0].text) },
  });
  return card.outputFiles[0].text;
}

// Run as a script, and not imported by a test: write the file.
if (process.argv[1] === fileURLToPath(import.meta.url)) await writeFile(output, await bundle());
