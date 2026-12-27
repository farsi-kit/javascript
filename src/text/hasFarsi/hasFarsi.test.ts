import { expect, it } from 'vitest';
import { hasPersian } from '../hasPersian/hasPersian.js';
import { hasFarsi } from './hasFarsi.js';

it('is the same function as hasPersian', () => {
  expect(hasFarsi).toBe(hasPersian);
  expect(hasFarsi('This text includes فارسی')).toBe(true);
});
