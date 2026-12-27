import { expect, it } from 'vitest';
import { normalizeText } from '../normalizeText/normalizeText.js';
import { cleanText } from './cleanText.js';

it.each([
  ['سَلامٌ   123   دنیا', 'سلام ۱۲۳ دنیا'],
  ['  علي!!! خوبي؟؟ ', 'علی! خوبی؟'],
  ['نیم\u200cفاصله', 'نیم\u200cفاصله'],
  ['', ''],
])('cleans %j', (text, result) => {
  expect(cleanText(text)).toBe(result);
});

it('keeps half-spaces that normalizeText removes', () => {
  const text = 'می\u200cرود  12';
  expect(cleanText(text).replaceAll('\u200c', '')).toBe(normalizeText(text));
});
