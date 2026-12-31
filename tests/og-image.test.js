const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('social metadata points to the generated deployed OG image', () => {
  const image = 'https://sunny-antora-reception.template2-luxury.pages.dev/assets/og-image.jpg';
  assert.ok(html.includes(`<meta property="og:image" content="${image}"`));
  assert.ok(html.includes(`<meta name="twitter:image" content="${image}"`));
  assert.ok(fs.existsSync(path.join(root, 'tools', 'generate-og-image.mjs')));
});

test('the OG image generator labels the event as a reception', () => {
  const generator = fs.readFileSync(path.join(root, 'tools', 'generate-og-image.mjs'), 'utf8');
  assert.match(generator, /<p class="eyebrow">The Reception Of<\/p>/);
});
