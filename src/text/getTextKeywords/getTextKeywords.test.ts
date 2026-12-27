import { expect, it } from 'vitest';
import { getTextKeywords } from './getTextKeywords.js';

it('sorts by frequency, skips stop words and respects the limit', () => {
  expect(getTextKeywords('کتاب خوب است برای کتاب خوب کتاب')).toEqual(['کتاب', 'خوب']);
  expect(getTextKeywords('کتاب خوب کتاب', 1)).toEqual(['کتاب']);
  expect(getTextKeywords('یکم دوم سوم چهارم پنجم ششم')).toHaveLength(5);
});
