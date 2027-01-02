const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'config.js'), 'utf8');
const config = vm.runInNewContext(`${source}\nINVITE_CONFIG`);

test('client details are set for the Hasibur & Sadia reception with the groom first', () => {
  assert.equal(config.couple.name1, 'Md Hasibur Rahman');
  assert.equal(config.couple.name2, 'Sadia Hossen');
  assert.equal(config.weddingDateTime, '2027-03-27T13:30:00+06:00');
  assert.equal(config.dateDisplay, 'Saturday, 27 March 2027');
  assert.equal(config.venue.name, 'Suchona Party Palace');
  assert.match(config.venue.address, /Avenue Junayad Tower/);
  assert.equal(config.venue.mapQuery, '23.838016,90.251002');
  assert.equal(config.events[0].venue, 'Suchona Party Palace');
  assert.equal(config.bn.venue.name, 'সুচনা পার্টি প্যালেস');
  assert.match(config.welcome.parents1, /Minas Uddin/);
  assert.match(config.welcome.parents1, /Rabeya Begum/);
  assert.equal(config.welcome.parents2, 'Daughter of Md Delowar Hossen & Farida Akter');
  assert.match(config.welcome.parents2, /Farida Akter/);
  assert.equal(config.bn.couple.name1, 'মোঃ হাসিবুর রহমান');
  assert.equal(config.bn.couple.name2, 'সাদিয়া হোসেন');
  assert.equal(config.events[0].time, '1:30 PM onwards');
  assert.equal(config.events[0].calStart, '13:30');
  assert.equal(config.bn.events[0].time, 'দুপুর ১:৩০টা থেকে');
  assert.equal(config.bn.events[0].calStart, '13:30');
  assert.match(config.bn.welcome.parents1, /মোঃ মিনাছ উদ্দিন/);
  assert.match(config.bn.welcome.parents2, /মোঃ দেলোয়ার হোসেন ও ফরিদা আক্তার/);
});

test('removed sections are gone from both languages', () => {
  for (const cfg of [config, config.bn]) {
    assert.equal(cfg.story, undefined);
    assert.equal(cfg.gallery, undefined);
    assert.equal(cfg.rsvp, undefined);
    assert.ok(!(cfg.customSections || []).some((section) => section.layout === 'cards'), 'dress code cards removed');
  }
});

test('hero eyebrow reflects a reception in both languages', () => {
  const script = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
  assert.match(script, /eyebrowWedding: "The Reception of"/);
  assert.match(script, /eyebrowWedding: "রিসেপশন উপলক্ষে"/);
});

test('welcome eyebrow and 1:30 PM time are aligned across languages', () => {
  const script = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
  assert.match(script, /welcomeEyebrow: "Cordially invited with family"/);
  assert.match(script, /welcomeEyebrow: "সপরিবারে আমন্ত্রিত"/);
  assert.equal(config.events[0].time, '1:30 PM onwards');
  assert.equal(config.bn.events[0].time, 'দুপুর ১:৩০টা থেকে');
});
