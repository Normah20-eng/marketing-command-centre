import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const html = await readFile(`${root}index.html`, 'utf8');
const css = await readFile(`${root}src/styles.css`, 'utf8');
const code = (await Promise.all(['data.js','analytics.js','app.js'].map(file=>readFile(`${root}src/${file}`,'utf8'))))
  .map(text=>text.replace(/^import .*?;\n/gm,'').replace(/^export /gm,''))
  .join('\n');
const standalone = html.replace('<link rel="stylesheet" href="./src/styles.css">',()=>`<style>${css}</style>`)
  .replace('<script type="module" src="./src/app.js"></script>',()=>`<script type="module">\n${code}\n</script>`);
await writeFile(`${root}Marketing-Command-Centre.html`, standalone);
console.log('Standalone dashboard: Marketing-Command-Centre.html');
