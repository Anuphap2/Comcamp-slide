import { cp, mkdir, writeFile } from 'node:fs/promises';
import { build, context } from 'esbuild';

const dev = process.argv.includes('--dev');
const options = {
  entryPoints: ['src/main.jsx'],
  bundle: true,
  charset: 'utf8',
  outfile: 'build/deck.js',
  target: 'es2020',
  jsx: 'automatic',
  minify: !dev,
  loader: { '.md': 'text', '.ino': 'text', '.woff2': 'file' },
  logLevel: 'info',
};

await mkdir('build', { recursive: true });
await cp('images', 'build/images', { recursive: true });
await writeFile(
  'build/index.html',
  `<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>ComCamp #25 · Smart Room Hub · Arduino &amp; IoT</title>
    <link rel="stylesheet" href="./deck.css">
    <script defer src="./deck.js"></script>
  </head>
  <body><div id="root"></div></body>
</html>
`,
);

if (dev) {
  const server = await context(options);
  await server.watch();
  await server.serve({ servedir: 'build', host: '127.0.0.1', port: 5173 });
} else {
  await build(options);
}
