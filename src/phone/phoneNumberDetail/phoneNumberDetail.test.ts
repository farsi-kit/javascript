import { describe, expect, it } from 'vitest';
import { phoneNumberDetail } from './phoneNumberDetail.js';

describe('Find details', () => {
  it('Should return true', () => {
    expect(phoneNumberDetail('09022002580')).toEqual(
      expect.objectContaining({
        base: 'کشوری',
        operator: 'ایرانسل',
        type: ['permanent', 'credit'],
      }),
    );
    expect(phoneNumberDetail('09981000000')).toEqual(
      expect.objectContaining({
        base: 'کشوری',
        operator: 'شاتل موبایل',
        type: ['credit'],
      }),
    );
    expect(phoneNumberDetail('09300880440')).toEqual(
      expect.objectContaining({
        base: 'کشوری',
        operator: 'ایرانسل',
        type: ['permanent', 'credit'],
      }),
    );
    expect(phoneNumberDetail('09340880440')).toEqual(
      expect.objectContaining({
        base: 'کشوری',
        operator: 'کیش',
        type: ['credit'],
      }),
    );
    expect(phoneNumberDetail('09310880440')).toEqual(
      expect.objectContaining({
        base: 'کشوری',
        operator: 'اسپادان',
        type: ['credit'],
      }),
    );
    expect(phoneNumberDetail('09022002580')?.province.length).toEqual(0);
  });

  it('Should return null', () => {
    expect(phoneNumberDetail('09802002580')).toEqual(null);
  });
});
