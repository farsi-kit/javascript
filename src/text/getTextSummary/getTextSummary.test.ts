import { expect, it } from 'vitest';
import { getTextSummary } from './getTextSummary.js';

it('summarizes the analysis in Persian', () => {
  expect(getTextSummary('سلام دنیا. چطوری؟')).toBe(
    'متن شامل 3 کلمه در 2 جمله است. زبان اصلی: فارسی (100% اطمینان). پیچیدگی: ساده. احساسات: خنثی. زمان مطالعه تقریبی: 1 دقیقه.',
  );
});

it('names the other detected languages', () => {
  expect(getTextSummary('Hello World')).toContain('زبان اصلی: انگلیسی');
  expect(getTextSummary('سلام Hello')).toContain('زبان اصلی: مختلط');
  expect(getTextSummary('123')).toContain('زبان اصلی: نامشخص');
  expect(() => getTextSummary('')).toThrow('textAnalyzer: Input must be a non-empty string');
});
