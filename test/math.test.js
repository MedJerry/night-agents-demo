import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, max } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));
test('max', () => assert.equal(max([-5, -2, -9]), -2));
