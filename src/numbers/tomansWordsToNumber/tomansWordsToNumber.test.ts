import { describe, expect, it } from 'vitest';
import { tomansWordsToNumber } from './tomansWordsToNumber.js';

describe('tomansWordsToNumber', () => {
  it("should convert 'یک تومن' to 1000 in colloquial mode", () => {
    expect(tomansWordsToNumber('یک تومن')).toBe(1000);
  });

  it("should convert 'صد تومن' to 100000 in colloquial mode", () => {
    expect(tomansWordsToNumber('صد تومن')).toBe(100000);
  });

  it("should convert 'یک تومان' to 1 in formal mode", () => {
    expect(tomansWordsToNumber('یک تومان', { formal: true })).toBe(1);
  });

  it('should work without explicit currency unit', () => {
    expect(tomansWordsToNumber('یک')).toBe(1000);
  });

  it("should convert to rials when 'to' is specified", () => {
    expect(tomansWordsToNumber('یک تومن', { to: 'rial' })).toBe(10000);
  });

  it("should convert 'صد تومن' to 1000000 rials", () => {
    expect(tomansWordsToNumber('صد تومن', { to: 'rial' })).toBe(1000000);
  });

  it('should handle complex numbers', () => {
    expect(tomansWordsToNumber('یک هزار تومان')).toBe(1000);
    expect(tomansWordsToNumber('هزار تومان')).toBe(1000);
  });

  it('should handle empty input', () => {
    expect(tomansWordsToNumber('')).toBe(0);
  });

  it('should handle formal mode with large numbers', () => {
    expect(tomansWordsToNumber('یک میلیون تومان', { formal: true })).toBe(1000000);
  });

  it('should handle formal mode conversion to rials', () => {
    expect(tomansWordsToNumber('یک تومان', { formal: true, to: 'rial' })).toBe(10);
  });
});
