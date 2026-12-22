import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, mode } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));
test('mode', () => {
  assert.equal(mode([1, 2, 2, 3]), 2);
  assert.equal(mode([1, 1, 2, 2]), 1);
});
