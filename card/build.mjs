/** Writes the built card where the integration serves it from. */
import { writeFile } from 'node:fs/promises';
import { bundle } from './bundle.mjs';

const output = new URL('../custom_components/constellation/frontend/constellation-card.js', import.meta.url);

await writeFile(output, await bundle());
