import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, min } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));

test('min', () => {
  assert.equal(min([4, -2, 9]), -2);
  assert.equal(min([]), undefined);
});
