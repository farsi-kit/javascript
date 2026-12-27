import { expect, it } from 'vitest';
import { normalizeText } from './normalizeText.js';

it.each([
  ['  سَلام   دنيا 12!!! ', 'سلام دنیا ۱۲!'],
  ['نیم‌فاصله', 'نیمفاصله'],
  ['كیف ٣??', 'کیف ٣?'],
  ['', ''],
  ['a\u200bb\u200dc\ufeffd', 'abc d'],
])('normalizes %s using the archived character rules', (value, result) => {
  expect(normalizeText(value)).toBe(result);
});
