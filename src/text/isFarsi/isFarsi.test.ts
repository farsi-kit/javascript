import { expect, it } from 'vitest';
import { faComplexText, faText } from '../farsiChars.js';
import { isPersian } from '../index.js';
import { toPersianChars } from '../toPersianChars/toPersianChars.js';
import { isFarsi } from './isFarsi.js';

it('is the same function as isPersian', () => {
  expect(isFarsi).toBe(isPersian);
});

it.each([
  'این یک متن فارسی است؟',
  'آیا سیستم میتواند گزینه های دیگری را به اشتباه به عنوان متن فارسی تشخیص دهد؟',
])('accepts %s', (text) => {
  expect(isPersian(text)).toBe(true);
});

it.each([
  'Lorem Ipsum Test',
  'これはペルシア語のテキストですか',
  'Это персидский текст?',
  '这是波斯文字吗?',
  'هل هذا نص فارسي؟',
  'أكد رئيس اللجنة العسكرية الممثلة لحكومة الوفاق الوطني في ليبيا أحمد علي أبو شحمة، أن اللجنة لا تستطيع تنفيذ خطتها لإخراج العناصر الأجنبية من أراضي البلاد.',
  '',
])('rejects %j', (text) => {
  expect(isPersian(text)).toBe(false);
});

it('accepts converted letters, complex text and a custom trim pattern', () => {
  expect(isPersian(toPersianChars('مهدی'))).toBe(true);
  expect(isPersian(toPersianChars('شاه'))).toBe(true);
  expect(isPersian('مسئول')).toBe(false);
  expect(isPersian('مسئول', true)).toBe(true);
  expect(isPersian('سلام_دنیا', false, /_/g)).toBe(true);
});

it('exports the character sets used by isPersian', () => {
  for (const char of faText) expect(isPersian(char, false, /$^/), char).toBe(true);
  for (const char of faComplexText) expect(isPersian(char, true, /$^/), char).toBe(true);
});
