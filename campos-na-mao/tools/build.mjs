// Gera dist/campos-na-mao.html (arquivo único). Uso: node tools/build.mjs
import fs from 'node:fs';
const r = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const strip = (s) => s.replace(/^import .*$/gm, '').replace(/^export /gm, '');
const js = ['src/zonas.js', 'src/calc.js', 'src/links.js', 'src/app.js'].map((f) => strip(r(f))).join('\n');
let html = r('index.html').replace('/*CSS*/', r('css/style.css')).replace('<script type="module" src="src/app.js"></script>', () => `<script>\n${js}\n</script>`);
fs.mkdirSync(new URL('../dist', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../dist/campos-na-mao.html', import.meta.url), html);
// fragmento para o Artifact (sem doctype/html/head/body)
const frag = html.replace(/<!doctype html>\s*/i, '').replace(/<\/?(html|head|body)[^>]*>/g, '').replace(/<meta charset[^>]*>|<meta name="viewport"[^>]*>/g, '');
fs.writeFileSync(new URL('../dist/artifact.html', import.meta.url), frag);
console.log('ok', html.length);
