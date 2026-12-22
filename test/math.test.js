import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, power } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));
test('power', () => assert.equal(power(2, 3), 8));
