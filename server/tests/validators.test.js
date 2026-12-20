const test = require('node:test');
const assert = require('node:assert/strict');
const { validateInquiry } = require('../src/validators/inquiryValidator');
const { validateReservation } = require('../src/validators/reservationValidator');
const { validateMenuItem } = require('../src/validators/menuItemValidator');

test('inquiry validator accepts valid input', () => {
  const result = validateInquiry({
    fullName: 'Abebe Bekele',
    phone: '+251707157322',
    message: 'I would like to know your opening hours.'
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('inquiry validator rejects invalid phone and short message', () => {
  const result = validateInquiry({
    fullName: 'A',
    phone: 'abc',
    message: 'Hi'
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.message);
});

test('reservation validator accepts valid input', () => {
  const result = validateReservation({
    fullName: 'Abebe Bekele',
    phone: '0707157322',
    date: '2026-12-25',
    time: '18:30',
    partySize: '4',
    note: ''
  });
  assert.equal(result.isValid, true);
});

test('reservation validator rejects invalid time and party size', () => {
  const result = validateReservation({
    fullName: 'Abebe Bekele',
    phone: '0707157322',
    date: '2026-12-25',
    time: '25:99',
    partySize: '0'
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.time);
  assert.ok(result.errors.partySize);
});

test('menu item validator requires category and non-negative price', () => {
  const invalid = validateMenuItem({ name: 'Coffee', price: -10, categoryId: 0 });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.price);
  assert.ok(invalid.errors.categoryId);

  const valid = validateMenuItem({
    name: 'Coffee',
    price: 60,
    categoryId: 1,
    is_available: true
  });
  assert.equal(valid.isValid, true);
});
