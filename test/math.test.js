import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, clamp } from '../src/math.js';

test('add', () => assert.equal(add(2, 3), 5));

test('clamp within bounds', () => assert.equal(clamp(5,1,10),5));
test('clamp below lower', () => assert.equal(clamp(-2,0,3),0));
test('clamp above upper', () => assert.equal(clamp(8,0,5),5));
