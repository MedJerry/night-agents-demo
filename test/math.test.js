import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, gcd } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));

test('gcd', () => {
  assert.equal(gcd(48, 18), 6);
  assert.equal(gcd(-48, 18), 6);
  assert.equal(gcd(48, -18), 6);
  assert.equal(gcd(-48, -18), 6);
  assert.equal(gcd(0, 5), 5);
  assert.equal(gcd(5, 0), 5);
  assert.equal(gcd(0, 0), 0);
});
