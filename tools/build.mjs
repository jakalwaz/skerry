// Bundles the app into site/, which can be put on any web server as it is.
import { build } from 'esbuild';
import { copyFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const { metafile } = await build({ entryPoints: [at('src/main.js')], outfile: at('site/app.js'), bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'none', metafile: true });
mkdirSync(at('site/fonts'), { recursive: true });
const from = 'node_modules/@fontsource-variable/ysabeau-office';
for (const style of ['normal', 'italic']) copyFileSync(at(`${from}/files/ysabeau-office-latin-wght-${style}.woff2`), at(`site/fonts/ysabeau-${style}.woff2`));
copyFileSync(at(`${from}/LICENSE`), at('site/fonts/OFL.txt'));
process.stdout.write(`app.js ${Math.round(Object.values(metafile.outputs)[0].bytes / 1024)} KB\n`);
