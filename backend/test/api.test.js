const test = require('node:test');
const assert = require('node:assert');
const { validateBook } = require('../server');

test('valid book passes', () => {
  assert.strictEqual(validateBook('Clean Code', 'Robert Martin'), null);
});

test('empty title fails', () => {
  assert.ok(validateBook('', 'Robert Martin'));
});

test('empty author fails', () => {
  assert.ok(validateBook('Clean Code', ''));
});

test('very short title fails', () => {
  assert.ok(validateBook('A', 'Robert Martin'));
});
