import { expect, it } from 'vitest';
import { hasPersian } from './hasPersian.js';

it.each([
  'این یک متن فارسی است؟',
  'هل هذا نص فارسي؟',
  'آیا سیستم میتواند گزینه های دیگری را به اشتباه به عنوان متن فارسی تشخیص دهد؟',
  'This text includes فارسی',
  'Это персидский س текст?',
  'أكد رئيس اللجنة العسكرية الممثلة لحكومة الوفاق أراضي البلاد.',
])('finds a Persian character in %s', (text) => {
  expect(hasPersian(text)).toBe(true);
});

it.each([
  'Lorem Ipsum Test',
  'これはペルシア語のテキストですか',
  'Это персидский текст?',
  '这是波斯文字吗?',
  '',
])('finds nothing in %j', (text) => {
  expect(hasPersian(text)).toBe(false);
});

it('accepts shared Arabic characters in complex mode', () => {
  expect(hasPersian('ئ')).toBe(false);
  expect(hasPersian('ئ', true)).toBe(true);
});
