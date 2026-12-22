import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, range } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));

test('range', () => {
  assert.equal(range([1, 5, 2]), 4);
  assert.equal(range([-1, -5, -2]), 4);
  assert.equal(range([-1, 5, 0]), 6);
});
