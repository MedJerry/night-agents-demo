import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, isPrime } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));
test('isPrime', () => {
  assert.equal(isPrime(7), true);
  assert.equal(isPrime(9), false);
  assert.equal(isPrime(2), true);
  assert.equal(isPrime(0), false);
  assert.equal(isPrime(1), false);
  assert.equal(isPrime(-5), false);
  assert.equal(isPrime(4.5), false);
});
