const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('Bangla is the default language when the visitor has not chosen English', () => {
  const fn = script.match(/function initialLang\(\) \{[\s\S]*?\n  \}/)[0];
  assert.match(fn, /if \(saved === "en"\) return "en";/);
  assert.match(fn, /return "bn";/);
  assert.doesNotMatch(fn, /toLowerCase\(\)\.indexOf\("bn"\)/);
});

test('the page paints in Bangla first and only switches to English on toggle', () => {
  assert.match(html, /<html lang="bn">/);
  assert.match(html, /if \(saved === "en"\) \{\s*document\.documentElement\.lang = "en";\s*\} else \{\s*document\.documentElement\.lang = "bn";\s*\}/);
  assert.doesNotMatch(html, /getItem\("invite-lang"\) === "bn"/);
});
