import { cp, mkdir, writeFile } from 'node:fs/promises';
import { build, context } from 'esbuild';

const dev = process.argv.includes('--dev');
const lan = process.argv.includes('--lan');
const options = {
  entryPoints: {
    deck: 'src/main.jsx',
    companion: 'src/companion/main.jsx',
  },
  bundle: true,
  charset: 'utf8',
  outdir: 'build',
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
    <title>ComCamp #25 · Arduino &amp; IoT · CS MJU</title>
    <link rel="stylesheet" href="./deck.css">
    <script defer src="./deck.js"></script>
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
    <meta name="theme-color" content="#ffffff">
    <title>ComCamp #25 · มือถือ</title>
    <link rel="stylesheet" href="./companion.css">
    <script defer src="./companion.js"></script>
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
