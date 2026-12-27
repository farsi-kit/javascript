import { expect, it } from 'vitest';
import { slugifyWithNumbers } from './slugifyWithNumbers.js';

it('writes digits in Persian', () => {
  expect(slugifyWithNumbers('متن ۱۲۳')).toBe('متن-۱۲۳');
  expect(slugifyWithNumbers('text 456')).toBe('text-۴۵۶');
  expect(slugifyWithNumbers('text 456', '_')).toBe('text_۴۵۶');
});
