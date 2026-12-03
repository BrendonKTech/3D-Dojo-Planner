const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load');

const dojo = load('rooms');
const ROOMS = dojo.ROOMS;

test('every room id is unique', () => {
  const ids = ROOMS.map(r => r.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every room has at least one box and one door', () => {
  for (const r of ROOMS) {
    assert.ok(r.bounds.length > 0, `${r.id} has no bounds`);
    assert.ok(r.doors.length > 0, `${r.id} has no doors`);
  }
});

test('boxes have positive size', () => {
  for (const r of ROOMS) for (const b of r.bounds) {
    assert.ok(b.x2 > b.x1 && b.z2 > b.z1 && b.y2 > b.y1, `${r.id} has a flat or inside-out box`);
  }
});

test('doors face along one axis only', () => {
  for (const r of ROOMS) for (const d of r.doors) {
    assert.equal(Math.abs(d.ox) + Math.abs(d.oz), 1, `${r.id} door at ${d.x},${d.z} faces diagonally`);
  }
});

test('every room is in a known category', () => {
  for (const r of ROOMS) assert.ok(r.cat in dojo.CATS, `${r.id} has unknown category ${r.cat}`);
});

test('the lookup table matches the list', () => {
  for (const r of ROOMS) assert.equal(dojo.ROOM_BY_ID[r.id], r);
});

test.skip('Dry Dock keeps the shallow strip along its main door', () => {
  const dock = dojo.ROOM_BY_ID.dry_dock;
  const strip = dock.bounds.find(b => b.y1 === -30);
  assert.ok(strip, 'the -30 m strip is missing: was rooms.js regenerated?');
  assert.equal(strip.z2 - strip.z1, 15.5);
});

test.skip('costs list one amount per clan tier, never going down', () => {
  for (const r of ROOMS) for (const [res, amounts] of Object.entries(r.cost || {})) {
    assert.ok(res in dojo.RESOURCES, `${r.id} uses unknown resource ${res}`);
    assert.equal(amounts.length, 5, `${r.id} ${res}`);
    for (let i = 1; i < 5; i++) assert.ok(amounts[i] >= amounts[i - 1], `${r.id} ${res} goes down`);
  }
});

test.skip('discontinued rooms cost nothing and point at a real room', () => {
  for (const r of ROOMS.filter(r => r.old)) {
    assert.deepEqual({ ...r.cost }, {});
    assert.ok(dojo.ROOM_BY_ID[r.like], `${r.id} is "like" a room that doesn't exist`);
  }
});
