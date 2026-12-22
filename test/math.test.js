import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, isOdd } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));
test('isOdd', () => {
  assert.equal(isOdd(1), true);
  assert.equal(isOdd(2), false);
  assert.equal(isOdd(3), true);
  assert.equal(isOdd(4), false);
});
