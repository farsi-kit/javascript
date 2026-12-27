import { describe, expect, it } from 'vitest';
import { slugify } from './slugify.js';

describe('slugify', () => {
  describe('Basic functionality', () => {
    it('should convert Persian text to URL-safe slug', () => {
      expect(slugify('سلام دنیا')).toBe('سلام-دنیا');
      expect(slugify('این یک متن فارسی است')).toBe('این-یک-متن-فارسی-است');
    });

    it('should handle empty and invalid inputs', () => {
      expect(() => slugify('')).toThrow('slugify: Input must be a non-empty string');
      expect(() => slugify(null as unknown as string)).toThrow(
        'slugify: Input must be a non-empty string',
      );
      expect(() => slugify(undefined as unknown as string)).toThrow(
        'slugify: Input must be a non-empty string',
      );
    });

    it('should normalize Arabic characters to Persian', () => {
      expect(slugify('علي احمد')).toBe('علی-احمد');
      expect(slugify('يوسف')).toBe('یوسف');
      expect(slugify('ك')).toBe('ک');
    });

    it('should remove diacritics', () => {
      expect(slugify('سَلامٌ')).toBe('سلام');
      expect(slugify('بِسْمِ اللّٰهِ')).toBe('بسم-اللٰه');
    });

    it('should handle punctuation', () => {
      expect(slugify('سلام، دنیا!')).toBe('سلام-دنیا');
      expect(slugify('آیا سلام؟')).toBe('ایا-سلام');
      expect(slugify('«نقل قول»')).toBe('نقل-قول');
    });
  });

  describe('Options', () => {
    it('should respect separator option', () => {
      expect(slugify('سلام دنیا', { separator: '_' })).toBe('سلام_دنیا');
      expect(slugify('سلام دنیا', { separator: '.' })).toBe('سلام.دنیا');
    });

    it('should respect lowercase option', () => {
      expect(slugify('سلام دنیا', { lowercase: false })).toBe('سلام-دنیا');
      expect(slugify('Hello World', { lowercase: true })).toBe('hello-world');
    });

    it('should handle maxLength option', () => {
      const longText = 'این یک متن بسیار طولانی است که باید کوتاه شود';
      expect(slugify(longText, { maxLength: 20 }).length).toBeLessThanOrEqual(20);
    });

    it('should preserve numbers when specified', () => {
      expect(slugify('متن ۱۲۳', { preserveNumbers: true })).toBe('متن-۱۲۳');
      expect(slugify('text 123', { preserveNumbers: true })).toBe('text-۱۲۳');
    });

    it('should apply custom replacements', () => {
      expect(slugify('سلام دنیا', { customReplacements: { سلام: 'hello' } })).toBe('hello-دنیا');
    });

    it('should reduce whitespace and hyphens to one separator', () => {
      expect(slugify('سلام   دنیا', { removeRepeatedSeparators: true })).toBe('سلام-دنیا');
      expect(slugify('سلام---دنیا', { removeRepeatedSeparators: false, separator: '-' })).toBe(
        'سلام-دنیا',
      );
    });
  });

  describe('Edge cases', () => {
    it('should handle text with only spaces', () => {
      expect(slugify('   ')).toBe('');
    });

    it('should handle text with only punctuation', () => {
      expect(slugify('!!!???')).toBe('');
    });

    it('should handle mixed languages', () => {
      expect(slugify('hello سلام world')).toBe('hello-سلام-world');
    });

    it('should handle numbers in text', () => {
      expect(slugify('سال ۱۴۰۰')).toBe('سال-۱۴۰۰');
      expect(slugify('year 2023')).toBe('year-۲۰۲۳');
    });

    it('should trim leading and trailing separators', () => {
      expect(slugify('  سلام دنیا  ')).toBe('سلام-دنیا');
    });
  });

  describe('Real-world examples', () => {
    it('keeps half-spaces and replaces alef with madda', () => {
      expect(slugify('چگونه برنامه\u200cنویسی یاد بگیریم؟')).toBe(
        'چگونه-برنامه\u200cنویسی-یاد-بگیریم',
      );
      expect(slugify('۱۰ نکته مهم برای توسعه\u200cدهندگان')).toBe(
        '۱۰-نکته-مهم-برای-توسعه\u200cدهندگان',
      );
      expect(slugify('گوشی آیفون ۱۴ پرو')).toBe('گوشی-ایفون-۱۴-پرو');
      expect(slugify('لپ\u200cتاپ MacBook Pro')).toBe('لپ\u200cتاپ-macbook-pro');
      expect(slugify('علی\u200cرضا احمدی')).toBe('علی\u200cرضا-احمدی');
    });

    it('cuts a long slug at a separator only in the last fifth', () => {
      expect(slugify('abcdefgh ijkl', { maxLength: 10 })).toBe('abcdefgh-i');
      expect(slugify('abcdefghi jkl', { maxLength: 10 })).toBe('abcdefghi');
    });

    it('converts digits to ASCII when they are not preserved', () => {
      expect(slugify('سال ۱۴۰۰ و ٣', { preserveNumbers: false })).toBe('سال-1400-و-3');
    });
  });
});
