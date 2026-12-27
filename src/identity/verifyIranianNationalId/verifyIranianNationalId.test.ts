import { describe, expect, it } from 'vitest';
import { validNationalIdPrefixes } from './prefixes.js';
import { verifyIranianNationalId } from './verifyIranianNationalId.js';

describe('verifyIranianNationalId Function Tests', () => {
  describe('Invalid National IDs', () => {
    it('should return false for an empty string', () => {
      expect(verifyIranianNationalId('')).toBe(false);
    });

    it('should return false for `undefined` or `null` input', () => {
      // @ts-expect-error Exercise invalid JavaScript input.
      expect(verifyIranianNationalId(undefined)).toBe(false);
      // @ts-expect-error Exercise invalid JavaScript input.
      expect(verifyIranianNationalId(null)).toBe(false);
    });

    it("should return false for a code with length < 8 (e.g. '1234567')", () => {
      expect(verifyIranianNationalId('1234567')).toBe(false);
    });

    it("should return false when parseInt(...) == 0 (e.g. '00000000')", () => {
      expect(verifyIranianNationalId('00000000')).toBe(false);
    });

    it("should return false for repeated-digit sequence '0000000000'", () => {
      expect(verifyIranianNationalId('0000000000')).toBe(false);
    });

    it("should return false for repeated-digit sequence '9999999999'", () => {
      expect(verifyIranianNationalId('9999999999')).toBe(false);
    });

    it("should return false if the 6 middle digits are all zero (e.g. '0010000000')", () => {
      expect(verifyIranianNationalId('0010000000')).toBe(false);
    });

    it("should return false for an invalid checksum (e.g. '1234567890')", () => {
      expect(verifyIranianNationalId('1234567890')).toBe(false);
    });

    it("should return false for 8-digit ID with invalid checksum (e.g. '12345678')", () => {
      expect(verifyIranianNationalId('12345678')).toBe(false);
    });

    it('should return false for a numeric input 0', () => {
      expect(verifyIranianNationalId(0)).toBe(false);
    });

    it("should return false for a known repeated-digit sequence '3333333333'", () => {
      expect(verifyIranianNationalId('3333333333')).toBe(false);
    });

    it("should return false for a 9-digit repeated code '777777777'", () => {
      expect(verifyIranianNationalId('777777777')).toBe(false);
    });

    it("should return false for a code that fails after zero-padding (e.g. '000123456')", () => {
      expect(verifyIranianNationalId('000123456')).toBe(false);
    });
  });

  describe('Valid National IDs', () => {
    it("should return true for '0499370899'", () => {
      expect(verifyIranianNationalId('0499370899')).toBe(true);
    });

    it('should return false for an 11-digit string that starts with an extra digit', () => {
      expect(verifyIranianNationalId('10499370899')).toBe(false);
    });

    it("should return true for '0790419904'", () => {
      expect(verifyIranianNationalId('0790419904')).toBe(true);
    });

    it("should return true for '1583250689'", () => {
      expect(verifyIranianNationalId('1583250689')).toBe(true);
    });

    it("should return true for '0684159414'", () => {
      expect(verifyIranianNationalId('0684159414')).toBe(true);
    });

    it("should return true for a valid 8-digit ID that passes zero-padding (e.g. '68415941')", () => {
      expect(verifyIranianNationalId('68415941')).toBe(true);
    });

    it('should return true for numeric input 1583250689', () => {
      expect(verifyIranianNationalId(1583250689)).toBe(true);
    });

    it("should return true for '4400276201'", () => {
      expect(verifyIranianNationalId('4400276201')).toBe(true);
    });

    it("should return true for '2540201288' - issue #413 regression test", () => {
      expect(verifyIranianNationalId('2540201288')).toBe(true);
    });

    it("should return true for '7400076205' - issue #439 regression test", () => {
      expect(verifyIranianNationalId('7400076205')).toBe(true);
    });
  });

  describe('Prefix Check (checkPrefix Option)', () => {
    const validListedPrefix = '0499370899';
    const validUnlistedPrefix = '7400076205';

    it('should default to skipping the prefix check', () => {
      expect(validNationalIdPrefixes.has('740')).toBe(false);
      expect(verifyIranianNationalId(validUnlistedPrefix)).toBe(true);
    });

    it('should reject an unlisted prefix only when checkPrefix is explicitly true', () => {
      expect(verifyIranianNationalId(validUnlistedPrefix, { checkPrefix: true })).toBe(false);
    });

    it('should accept a listed prefix under either setting', () => {
      expect(verifyIranianNationalId(validListedPrefix, { checkPrefix: true })).toBe(true);
      expect(verifyIranianNationalId(validListedPrefix, { checkPrefix: false })).toBe(true);
    });

    it('should reject a failing checksum whatever checkPrefix says', () => {
      expect(verifyIranianNationalId('9990419904')).toBe(false);
      expect(verifyIranianNationalId('9990419904', { checkPrefix: true })).toBe(false);
      expect(verifyIranianNationalId('9990419904', { checkPrefix: false })).toBe(false);
    });

    it('should apply the non-prefix rules when checkPrefix is false', () => {
      expect(verifyIranianNationalId('12345678', { checkPrefix: false })).toBe(false);
      expect(verifyIranianNationalId('7750000000', { checkPrefix: false })).toBe(false);
      expect(verifyIranianNationalId('1111111111', { checkPrefix: false })).toBe(false);
    });
  });

  describe('Additional Prefix Cases (775, 778, 986)', () => {
    it('should reject prefix 775 when the middle digits are all zero', () => {
      expect(verifyIranianNationalId('7750000000')).toBe(false);
      expect(verifyIranianNationalId('7750000000', { checkPrefix: true })).toBe(false);
    });

    it('should reject prefix 775 on a bad check digit, and accept the corrected one', () => {
      expect(verifyIranianNationalId('7751234503')).toBe(false);
      expect(verifyIranianNationalId('7751234504')).toBe(true);
      expect(verifyIranianNationalId('7751234504', { checkPrefix: true })).toBe(true);
    });

    it('should reject prefix 778 on a bad check digit, and accept the corrected one', () => {
      expect(verifyIranianNationalId('7781234567')).toBe(false);
      expect(verifyIranianNationalId('7781234561')).toBe(true);
      expect(verifyIranianNationalId('7781234561', { checkPrefix: true })).toBe(true);
    });

    it('should reject prefix 986 on a bad check digit, and accept the corrected one', () => {
      expect(verifyIranianNationalId('9861234568')).toBe(false);
      expect(verifyIranianNationalId('9861234561')).toBe(true);
      expect(verifyIranianNationalId('9861234561', { checkPrefix: true })).toBe(true);
    });

    it('should reject a second prefix-986 code failing mod-11, and accept the corrected one', () => {
      expect(verifyIranianNationalId('9869876543')).toBe(false);
      expect(verifyIranianNationalId('9869876544')).toBe(true);
      expect(verifyIranianNationalId('9869876544', { checkPrefix: true })).toBe(true);
    });
  });
});
