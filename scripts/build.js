import { cp, mkdir, writeFile } from 'node:fs/promises';
import { build, context } from 'esbuild';

const dev = process.argv.includes('--dev');
const lan = process.argv.includes('--lan');
const options = {
  entryPoints: {
    deck: 'src/main.jsx',
    companion: 'src/companion/main.jsx',
    'model-viewer': 'src/board3d/mv-entry.js',
  },
  bundle: true,
  charset: 'utf8',
  outdir: 'build',
  target: 'es2020',
  jsx: 'automatic',
  minify: !dev,
  loader: { '.md': 'text', '.ino': 'text', '.woff2': 'file', '.svg': 'text' },
  logLevel: 'info',
};

// GitHub Pages caches assets for 10 minutes; a per-build query string makes
// browsers fetch the new bundle right after a deploy.
const v = Date.now().toString(36);

await mkdir('build', { recursive: true });
await cp('images', 'build/images', { recursive: true });
// Decoder for the compressed 3D boards (see src/board3d/loadModelViewer.js).
await mkdir('build/draco', { recursive: true });
for (const file of ['draco_decoder.js', 'draco_decoder.wasm', 'draco_wasm_wrapper.js']) {
  await cp(new URL(import.meta.resolve('three/examples/jsm/libs/draco/gltf/' + file)), 'build/draco/' + file);
}
await writeFile(
  'build/index.html',
  `<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>ComCamp #25 · Arduino &amp; IoT · CS MJU</title>
    <meta name="description" content="สไลด์ค่าย ComCamp #25 สาขาวิทยาการคอมพิวเตอร์ ม.แม่โจ้ · Arduino Uno R3 และ NodeMCU ESP8266 ตั้งแต่ศูนย์">
    <meta property="og:title" content="ComCamp #25 · Arduino &amp; IoT · CS MJU">
    <meta property="og:description" content="สไลด์ค่าย ComCamp #25 · Arduino Uno R3 และ NodeMCU ESP8266">
    <meta property="og:type" content="website">
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%2303b800'/%3E%3Cpath d='M21 11.5a6.5 6.5 0 1 0 0 9' fill='none' stroke='%23121316' stroke-width='3.5' stroke-linecap='round'/%3E%3C/svg%3E">
    <link rel="stylesheet" href="./deck.css?v=${v}">
    <script defer src="./deck.js?v=${v}"></script>
  </head>
  <body><div id="root"></div></body>
</html>
`,
);
await writeFile(
  'build/companion.html',
  `<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
    <meta name="theme-color" content="#f4f4f6" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#121316" media="(prefers-color-scheme: dark)">
    <title>ComCamp #25 · มือถือ</title>
    <link rel="stylesheet" href="./companion.css?v=${v}">
    <script defer src="./companion.js?v=${v}"></script>
  </head>
  <body><div id="root"></div></body>
</html>
`,
);

if (dev) {
  const server = await context(options);
  await server.watch();
  await server.serve({ servedir: 'build', host: lan ? '0.0.0.0' : '127.0.0.1', port: 5173 });
} else {
  await build(options);
}
