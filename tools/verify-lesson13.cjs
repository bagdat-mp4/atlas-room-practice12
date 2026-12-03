'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');
const baseline = require('../evidence/lesson13/baseline/checker.js');
const current = require('../dist/app/checker.js');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const times = new Set(['09:00', '09:30', '09:31', '10:30', '11:00', '12:00', '14:00', '15:30', '23:50', '24:00', '', 'bad', '99:99']);
for (let minute = 0; minute < 1440; minute += 15) times.add(String(Math.floor(minute / 60)).padStart(2, '0') + ':' + String(minute % 60).padStart(2, '0'));
const durations = [-1, 0, 1, 30, 60, 119, 120, 121, 180, 240, '121', '', 'abc', 0.5];
const bookings = JSON.stringify(current.bookings());
let checked = 0;
let changedMessages = 0;
for (const start of times) for (const duration of durations) for (const blocked of [false, true]) {
  const input = {start, duration, blocked};
  const before = baseline.check(input);
  const after = current.check(input);
  assert.equal(after.available, before.available, JSON.stringify(input));
  assert.equal(after.code, before.code, JSON.stringify(input));
  if (before.code !== 'TOO_LONG') assert.equal(after.message, before.message, JSON.stringify(input));
  else {
    const interval = current.validate(start, duration);
    assert.ok(after.message.includes(String(interval.end - interval.start)));
    if (before.message !== after.message) changedMessages++;
  }
  checked++;
}
assert.equal(JSON.stringify(current.bookings()), bookings);
const hashes = {};
for (const file of ['booking-rules.js', 'fixtures.js']) {
  const original = fs.readFileSync(path.join(root, 'evidence/lesson13/baseline', file));
  const final = fs.readFileSync(path.join(root, 'dist/app', file));
  assert.deepEqual(final, original, file + ' must be unchanged');
  hashes[file] = crypto.createHash('sha256').update(final).digest('hex');
}
console.log(JSON.stringify({checked, changedMessages, decisionsUnchanged: true, otherMessagesUnchanged: true, bookingsUnchanged: true, hashes}, null, 2));
