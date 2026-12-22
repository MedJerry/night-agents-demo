import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, capitalize } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));
test('capitalize normal case', () => assert.equal(capitalize('night'), 'Night'));
test('capitalize empty string', () => assert.equal(capitalize(''), ''));

