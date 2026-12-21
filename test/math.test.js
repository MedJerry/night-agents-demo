import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, factorial } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));

test('factorial of 0', () => assert.equal(factorial(0), 1));
test('factorial of 5', () => assert.equal(factorial(5), 120));
test('factorial of negative throws', () => assert.throws(() => factorial(-1), RangeError));
test('factorial of non-integer throws', () => assert.throws(() => factorial(2.5), RangeError));
