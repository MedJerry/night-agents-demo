import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, min } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));

test('min returns the smallest number', () => assert.equal(min([3, -1, 5]), -1));
