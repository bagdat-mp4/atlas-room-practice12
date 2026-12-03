'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const checker = require(process.env.CHECKER_OVERRIDE ? path.resolve(process.env.CHECKER_OVERRIDE) : '../dist/app/checker.js');

for (const minutes of [121, 180]) {
  test('TOO_LONG feedback for ' + minutes + ' minutes states the 120 limit, the requested length and how to fix it', () => {
    const result = checker.check({start: '12:00', duration: minutes, blocked: false});
    assert.equal(result.code, 'TOO_LONG');
    assert.equal(result.available, false);
    assert.ok(typeof result.message === 'string' && result.message.length > 0);
    assert.ok(result.message.includes('120'), 'message must state the 120-minute limit');
    assert.ok(result.message.includes(String(minutes)), 'message must repeat the requested ' + minutes + ' minutes');
    assert.ok(/shorten/i.test(result.message), 'message must tell the user to shorten the request');
  });
}

test('zero minutes stays invalid with no booking change', () => {
  const before = checker.bookings();
  const result = checker.check({start: '12:00', duration: 0, blocked: false});
  assert.equal(result.code, 'INVALID_INTERVAL');
  assert.equal(result.available, false);
  assert.ok(result.message.length > 0);
  assert.deepEqual(checker.bookings(), before);
});

test('exactly 120 minutes stays available', () => {
  const result = checker.check({start: '12:00', duration: 120, blocked: false});
  assert.equal(result.code, 'AVAILABLE');
  assert.equal(result.available, true);
});

test('strict future rule stays: 09:00 and earlier are rejected', () => {
  assert.equal(checker.check({start: '09:00', duration: 30, blocked: false}).code, 'NOT_FUTURE');
  assert.equal(checker.check({start: '08:45', duration: 30, blocked: false}).code, 'NOT_FUTURE');
});

test('overlap and blocked-room decisions stay', () => {
  assert.equal(checker.check({start: '10:30', duration: 45, blocked: false}).code, 'OVERLAP');
  assert.equal(checker.check({start: '12:00', duration: 45, blocked: true}).code, 'BLOCKED');
});

for (const [label, start] of [['touch first booking start', '09:30'], ['touch first booking end', '11:00'], ['touch second booking start', '14:00'], ['touch second booking end', '15:30']]) {
  test('adjacent endpoint stays available: ' + label, () => {
    const result = checker.check({start, duration: 30, blocked: false});
    assert.equal(result.code, 'AVAILABLE');
    assert.equal(result.available, true);
  });
}

test('booking values and order stay unchanged through all checks', () => {
  const before = checker.bookings();
  for (const minutes of [0, 120, 121, 180]) checker.check({start: '12:00', duration: minutes, blocked: false});
  checker.check({start: '10:30', duration: 45, blocked: false});
  checker.check({start: '12:00', duration: 45, blocked: true});
  checker.check({start: '11:00', duration: 30, blocked: false});
  assert.deepEqual(checker.bookings(), before);
});

// Review on PR #3 (DiasTursynbek): say how much to shorten, guard against undefined, cover form strings and huge values.
for (const [minutes, phrase] of [[121, 'Shorten it by 1 minute to'], [180, 'Shorten it by 60 minutes to'], [241, 'Shorten it by 121 minutes to']]) {
  test('TOO_LONG for ' + minutes + ' minutes says exactly how much to shorten', () => {
    const result = checker.check({start: '12:00', duration: minutes, blocked: false});
    assert.equal(result.code, 'TOO_LONG');
    assert.ok(result.message.includes(phrase), result.message);
  });
}

test('TOO_LONG message never shows "undefined" when the length is missing', () => {
  for (const length of [undefined, NaN, null, 120]) {
    const message = checker.messages.TOO_LONG(length);
    assert.ok(!/undefined|NaN|null/.test(message), message);
    assert.ok(message.includes('120'));
  }
});

test('duration "121" as a form string gives the same TOO_LONG feedback as the number', () => {
  for (const duration of ['121', ' 121 ']) {
    const result = checker.check({start: '12:00', duration, blocked: false});
    assert.equal(result.code, 'TOO_LONG');
    assert.equal(result.message, checker.check({start: '12:00', duration: 121, blocked: false}).message);
  }
});

test('huge durations are INVALID_INTERVAL and are never echoed', () => {
  for (const duration of [1e21, '1000000000000000000000', '9'.repeat(400)]) {
    const result = checker.check({start: '12:00', duration, blocked: false});
    assert.equal(result.code, 'INVALID_INTERVAL');
    assert.ok(!/e\+|Infinity|\d{5,}/.test(result.message), result.message);
  }
});

test('23:30 with 121 minutes stays INVALID_INTERVAL (end-of-day check runs first, unchanged)', () => {
  assert.equal(checker.check({start: '23:30', duration: 121, blocked: false}).code, 'INVALID_INTERVAL');
});
