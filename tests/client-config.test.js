const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'config.js'), 'utf8');
const config = vm.runInNewContext(`${source}\nINVITE_CONFIG`);

test('client details are set for the Hasibur & Sadia reception with the groom first', () => {
  assert.equal(config.couple.name1, 'Md Hasibur Rahman');
  assert.equal(config.couple.name2, 'Sadia Hossen Antora');
  assert.match(config.weddingDateTime, /^2027-03-27T/);
  assert.equal(config.dateDisplay, 'Saturday, 27 March 2027');
  assert.equal(config.venue.name, 'Suchona Party Palace');
  assert.match(config.venue.address, /Avenue Junayad Tower/);
  assert.equal(config.venue.mapQuery, '23.7600768,90.3708672');
  assert.equal(config.events[0].venue, 'Suchona Party Palace');
  assert.equal(config.bn.venue.name, 'সুচনা পার্টি প্যালেস');
  assert.match(config.welcome.parents1, /Minas Uddin/);
  assert.match(config.welcome.parents1, /Rabeya Begum/);
  assert.match(config.welcome.parents2, /Delowar Hossen Alal/);
  assert.match(config.welcome.parents2, /Farida Akter/);
  assert.equal(config.bn.couple.name1, 'মোঃ হাসিবুর রহমান');
  assert.equal(config.bn.couple.name2, 'সাদিয়া হোসেন অন্তরা');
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
