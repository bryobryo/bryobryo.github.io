const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
process.on('uncaughtException', error => {
  console.error('::error::' + error.message.replaceAll('%', '%25').replaceAll('\n', '%0A').replaceAll('\r', '%0D'));
  process.exitCode = 1;
});
const root = path.resolve(__dirname, '../public-butterfly-restored');
const origin = 'https://rekjorekjo.github.io';
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const unescape = text => text.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi, entity => {
  const named = { '&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>' };
  if (named[entity]) return named[entity];
  return String.fromCodePoint(parseInt(entity.slice(entity[2] === 'x' ? 3 : 2, -1), entity[2] === 'x' ? 16 : 10));
});
const images = new Set(), missing = [];
let references = 0, pages = 0;
function check(raw, route) {
  if (!raw || /^(data:|blob:)/i.test(raw)) return;
  const url = new URL(unescape(raw), origin + route);
  if (url.origin !== origin) return;
  references++;
  images.add(url.pathname);
  const file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) missing.push({ page: route, image: raw });
}
for (const file of walk(root).filter(file => file.endsWith('.html'))) {
  pages++;
  const route = '/' + path.relative(root, file).split(path.sep).join('/').replace(/index\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');
  for (const tag of html.matchAll(/<(?:img|source)\b[^>]*>/gi)) {
    for (const attr of tag[0].matchAll(/\s(src|data-src|data-original|srcset|data-srcset)\s*=\s*(["'])(.*?)\2/gi)) {
      if (attr[1].endsWith('srcset')) for (const item of attr[3].split(',')) check(item.trim().replace(/\s+\d+(?:\.\d+)?[wx]$/, ''), route);
      else check(attr[3], route);
    }
  }
  for (const attr of html.matchAll(/\sstyle="([^"]*)"/gi)) {
    for (const url of unescape(attr[1]).matchAll(/url\(['"]?([^'"()]+)['"]?\)/g)) check(url[1], route);
  }
}
const redirects = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../astro-redirects.json')));
for (const [from, to] of Object.entries(redirects)) {
  assert(fs.existsSync(path.join(root, decodeURIComponent(from), 'index.html')), `Missing redirect: ${from}`);
  assert(fs.existsSync(path.join(root, decodeURIComponent(to), 'index.html')), `Missing redirect target: ${to}`);
}
console.log(JSON.stringify({ pages, references, images: images.size, missing, redirects: Object.keys(redirects).length }, null, 2));
assert.equal(missing.length, 0, 'Every local image reference must resolve');
