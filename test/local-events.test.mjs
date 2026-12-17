import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const window = {};
vm.runInNewContext(readFileSync(new URL('../assets/local-events.js', import.meta.url), 'utf8'), {window});
const at = stamp => window.extayEvents.schedule(Date.parse(stamp + '+09:00'));
const ids = stamp => Array.from(at(stamp), e=>e.id);
const village = stamp => at(stamp).find(e=>e.id==='village');

test('Jeonpo shows only eligible Busan events in descending prior daily attendance', () => {
  assert.deepEqual(ids('2026-11-25T23:59'), []);
  assert.deepEqual(ids('2026-12-17T23:59'), ['haeundae','gwangbok','village']);
  assert.deepEqual(ids('2026-12-18T00:00'), ['haeundae','gwangbok','village','oncheon']);
  assert.deepEqual(ids('2026-12-31T16:00'), ['haeundae','gwangbok','yongdusan','oncheon']);
  const all = new Map([...at('2026-12-18T12:00'),...at('2026-12-31T12:00')].map(e=>[e.id,e]));
  for (const e of all.values()) {
    const [lng,lat]=e.coordinates.split(',').map(Number);
    assert.ok(lng>128.8 && lng<129.4 && lat>35 && lat<35.4);
    assert.ok(e.destination && e.url.startsWith('https://'));
    for (const label of [e.title,e.venue,e.note,e.category,e.fee].filter(Boolean)) {
      for (const lang of ['ko','en','ja','zh','tw']) assert.ok(label[lang]?.trim());
    }
  }
});

test('KST closing changes just that event to the next session without reordering', () => {
  const offsets = stamp => Array.from(at(stamp), e=>e.offset);
  assert.deepEqual(offsets('2026-12-17T21:59'),[0,0,0]);
  assert.deepEqual(offsets('2026-12-17T22:00'),[0,0,1]);
  assert.deepEqual(offsets('2026-12-17T22:30'),[0,1,1]);
  assert.deepEqual(offsets('2026-12-17T23:00'),[1,1,1]);
  assert.deepEqual(offsets('2026-12-18T00:00'),[0,0,0,0]);
});

test('market skips closed weekdays and observes the Christmas extension', () => {
  assert.equal(village('2026-12-13T22:00'),undefined);
  assert.equal(village('2026-12-15T22:00'),undefined);
  assert.equal(village('2026-12-16T22:00').date,'2026-12-17');
  for (const [day,hour] of [[17,'16:00'],[19,'11:00'],[20,'11:00'],[21,'16:00'],[23,'16:00'],[24,'11:00'],[25,'11:00']]) {
    assert.equal(village('2026-12-'+day+'T10:00').sessions[0].open,hour);
  }
  assert.equal(village('2026-12-25T22:00'),undefined);
});

test('the midnight bell appears once and expires at the actual end', () => {
  assert.ok(!ids('2026-12-30T23:59').includes('yongdusan'));
  const bell = at('2027-01-01T00:29').find(e=>e.id==='yongdusan');
  assert.equal(bell.offset,-1);
  assert.equal(bell.sessions[0].closeDate,'2027-01-01');
  assert.ok(!ids('2027-01-01T00:30').includes('yongdusan'));
  assert.ok(!ids('2027-01-01T23:00').includes('yongdusan'));
});

test('final sessions expire without a placeholder after the last festival', () => {
  assert.deepEqual(ids('2027-01-10T23:00'),['gwangbok','oncheon']);
  assert.deepEqual(ids('2027-01-31T22:30'),['oncheon']);
  assert.deepEqual(ids('2027-02-10T23:00'),[]);
});
