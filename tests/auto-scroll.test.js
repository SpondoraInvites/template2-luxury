const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const root = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const configSource = fs.readFileSync(path.join(root, 'config.js'), 'utf8');
const config = vm.runInNewContext(`${configSource}\nINVITE_CONFIG`);

test('curtains auto-open and guided scroll is configured', () => {
  assert.equal(config.intro.autoOpen, true);
  assert.equal(config.autoScroll.enabled, true);
  assert.equal(config.autoScroll.delay, 2000);
  assert.equal(config.autoScroll.resumeDelay, 5000);
});

test('intro opens itself and notifies listeners when the curtains part', () => {
  assert.match(script, /if \(introAutoOpen\) \{\s*setTimeout\(function \(\) \{ if \(!opened\) open\(\); \}, 2000\);/);
  assert.match(script, /introEl\.classList\.add\("is-done"\);\s*markIntroOpened\(\);/);
  assert.match(script, /whenIntroOpened\(function \(\) \{\s*setTimeout\(play, startDelay\);\s*\}\);/);
});

test('auto-scroll pauses on manual input and resumes after the idle delay', () => {
  assert.match(script, /window\.addEventListener\("wheel", markManual, \{ passive: true \}\);/);
  assert.match(script, /window\.addEventListener\("touchmove", markManual, \{ passive: true \}\);/);
  assert.match(script, /function markManual\(\) \{[\s\S]*?stop\(\);[\s\S]*?resetResumeTimer\(\);/);
  assert.match(script, /resumeTimer = setTimeout\(function \(\) \{\s*resumeTimer = 0;\s*reachedEnd = false;\s*play\(\);\s*\}, resumeDelay\);/);
  assert.match(script, /if \(reduced\) return;\s*var ac = cfg\.autoScroll;/);
});

test('music tries to autoplay and falls back to the first gesture if blocked', () => {
  assert.match(script, /musicKick = play;/);
  assert.match(script, /whenIntroOpened\(function \(\) \{\s*if \(audio\.paused\) play\(\);\s*\}\);/);
  assert.match(script, /function armGesture\(\) \{[\s\S]*?window\.addEventListener\("pointerdown", gestureHandler/);
  assert.match(script, /p\.then\(function \(\) \{[\s\S]*?markPlaying\(\);\s*\}, function \(\) \{[\s\S]*?armGesture\(\);/);
});
