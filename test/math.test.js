import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, range } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));

test('range', () => {
  assert.deepEqual(range(1, 4), [1, 2, 3, 4]);
  assert.deepEqual(range(4, 1), []);
});
