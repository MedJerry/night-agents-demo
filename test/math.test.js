import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, median } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));
test('median', () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 3, 2]), 2.5);
  assert.equal(median([]), undefined);
});
