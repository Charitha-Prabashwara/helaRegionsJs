// tests/index.test.js
import { describe, test, expect } from '@jest/globals';
import { add } from '../src/index.js';

describe('add()', () => {
  test('adds two numbers correctly', () => {
    expect(add(2, 3)).toBe(5);
  });
});
