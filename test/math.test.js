import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, clamp } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));

test('clamp', () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(5, 0, 10), 5);
});
