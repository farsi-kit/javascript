import { expect, it } from 'vitest';
import { getTextSentiment } from './getTextSentiment.js';

it.each([
  ['این محصول عالی است', 'مثبت'],
  ['کیفیت بد و ضعیف', 'منفی'],
  ['خوب و بد', 'خنثی'],
  ['سلام دنیا', 'خنثی'],
])('labels %s as %s', (text, label) => {
  expect(getTextSentiment(text)).toBe(label);
});
