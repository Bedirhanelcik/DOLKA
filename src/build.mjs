// Builds ../index.html from index.src.html + studio.js, inlining the fonts as base64.
// Usage: npm install && npm run build
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const font = p => readFileSync(join(root, 'node_modules', p)).toString('base64');

let html = readFileSync(join(here, 'index.src.html'), 'utf8');
const fonts = {
  __ANTON__: '@fontsource/anton/files/anton-latin-400-normal.woff2',
  __LECK__: '@fontsource/leckerli-one/files/leckerli-one-latin-400-normal.woff2',
  __INTERT__: '@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2',
};
for (const [key, path] of Object.entries(fonts)) html = html.replace(key, font(path));
html = html.replace('/*STUDIO*/', readFileSync(join(here, 'studio.js'), 'utf8'));

writeFileSync(join(root, 'index.html'), html);
console.log(`index.html written (${Math.round(html.length / 1024)} KB)`);
