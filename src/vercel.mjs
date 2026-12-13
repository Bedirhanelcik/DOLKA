// Copies the built site into public/ for Vercel (only the page and its icons are served).
// Usage: npm run build:vercel
import { mkdirSync, copyFileSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public');
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'icons'), { recursive: true });
for (const f of ['index.html', 'favicon.ico', 'site.webmanifest']) copyFileSync(join(root, f), join(out, f));
for (const f of readdirSync(join(root, 'icons'))) copyFileSync(join(root, 'icons', f), join(out, 'icons', f));
console.log('public/ ready');
