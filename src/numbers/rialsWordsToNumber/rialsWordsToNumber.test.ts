import { describe, expect, it } from 'vitest';
import { rialsWordsToNumber } from './rialsWordsToNumber.js';

describe('rialsWordsToNumber', () => {
  it("should convert 'یک ریال' to 1000 in colloquial mode", () => {
    expect(rialsWordsToNumber('یک ریال')).toBe(1000);
  });

  it("should convert 'صد ریال' to 100000 in colloquial mode", () => {
    expect(rialsWordsToNumber('صد ریال')).toBe(100000);
  });

  it("should convert 'یک ریال' to 1 in formal mode", () => {
    expect(rialsWordsToNumber('یک ریال', { formal: true })).toBe(1);
  });

  it('should work without explicit currency unit', () => {
    expect(rialsWordsToNumber('یک')).toBe(1000);
  });

  it("should convert to tomans when 'to' is specified", () => {
    expect(rialsWordsToNumber('صد ریال', { to: 'toman' })).toBe(10000);
  });

  it('should handle complex numbers', () => {
    expect(rialsWordsToNumber('یک هزار ریال')).toBe(1000);
  });

  it('should handle empty input', () => {
    expect(rialsWordsToNumber('')).toBe(0);
  });

  it('should handle formal mode with large numbers', () => {
    expect(rialsWordsToNumber('یک میلیون ریال', { formal: true })).toBe(1000000);
  });
});
