import { describe, expect, it } from 'vitest';
import { phoneNumberNormalizer } from './phoneNumberNormalizer.js';

describe('Normalize', () => {
  it('throws on incomplete input and normalizes a complete local number', () => {
    expect(() => phoneNumberNormalizer('09', '+98')).toThrow(
      new Error('phone number is not valid'),
    );
    expect(phoneNumberNormalizer('09120000000', '+98')).toBe('+989120000000');
  });

  it('Should return the normalized phone number', () => {
    // normalize to 0
    expect(phoneNumberNormalizer('+989373708555', '0')).toEqual('09373708555');
    expect(phoneNumberNormalizer('989373708555', '0')).toEqual('09373708555');
    expect(phoneNumberNormalizer('00989022002580', '0')).toEqual('09022002580');
    expect(phoneNumberNormalizer('09122002580', '0')).toEqual('09122002580');
    expect(phoneNumberNormalizer('9322002580', '0')).toEqual('09322002580');

    // normalize to +98
    expect(phoneNumberNormalizer('09373708555', '+98')).toEqual('+989373708555');
    expect(phoneNumberNormalizer('09022002580', '+98')).toEqual('+989022002580');
    expect(phoneNumberNormalizer('09122002580', '+98')).toEqual('+989122002580');
    expect(phoneNumberNormalizer('9322002580', '+98')).toEqual('+989322002580');
    expect(phoneNumberNormalizer('00989022002580', '+98')).toEqual('+989022002580');
  });

  it('should throw if phone number is not valid', () => {
    expect(() => phoneNumberNormalizer('0', '+98')).toThrow();
    expect(() => phoneNumberNormalizer('+98', '+98')).toThrow();
    expect(() => phoneNumberNormalizer('99999999999', '+98')).toThrow();
    expect(() => phoneNumberNormalizer('   99999999     ', '+98')).toThrow();
    expect(() => phoneNumberNormalizer('09802002580', '0')).toThrow();
  });
});
