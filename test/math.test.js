import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, divide } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));

test('divide', () => {
  assert.equal(divide(8, 2), 4);
  assert.throws(() => divide(8, 0), {
    name: 'RangeError',
    message: 'Cannot divide by zero',
  });
});
