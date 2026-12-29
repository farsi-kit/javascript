import { expect, it } from 'vitest';
import { getNumberPlateInfo } from './getNumberPlateInfo.js';
import { normalizePlate } from './normalizePlate.js';

it('reads plate text and objects', () => {
  const result = getNumberPlateInfo('12ب14547');
  expect(result.isValid).toBe(true);
  expect(result.info).toEqual({
    type: 'Car',
    template: '12ب145ایران47',
    province: 'مرکزی',
    category: 'شخصی',
    details: {
      firstTwoDigits: '12',
      nextThreeDigits: '145',
      provinceCode: '47',
      plateCharacter: 'ب',
    },
  });
  expect(getNumberPlateInfo({ number: '12145-47', char: 'ب' })).toEqual(result);
  expect(getNumberPlateInfo('12145478')).toMatchObject({ isValid: true });
  expect(getNumberPlateInfo('12ب45147').isValid).toBe(true);
  expect(() => getNumberPlateInfo('12ب')).toThrow('plate must be 7 or 8 digits long, but 2');
});

it('separates digits and letters', () => {
  expect(normalizePlate('1234567الف')).toEqual({ numbers: '1234567', char: 'الف' });
  expect(normalizePlate({ number: '1234567', char: 'ب' })).toEqual({
    numbers: '1234567',
    char: 'ب',
  });
  expect(normalizePlate('1234567')).toEqual({ numbers: '1234567', char: undefined });
  expect(normalizePlate({ number: '12345678' })).toEqual({ numbers: '12345678', char: undefined });
});
