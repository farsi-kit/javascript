import { expect, it } from 'vitest';
import { carHandler } from './carHandler.js';

it('reads the province, category and parts', () => {
  expect(carHandler({ numbers: '1214547', char: 'ب' })).toEqual({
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
});

it('returns null for an unknown province and a missing letter', () => {
  expect(carHandler({ numbers: '1214501', char: undefined })).toEqual({
    type: 'Car',
    template: '12null145ایران1',
    province: null,
    category: null,
    details: {
      firstTwoDigits: '12',
      nextThreeDigits: '145',
      provinceCode: '1',
      plateCharacter: null,
    },
  });
  expect(carHandler({ numbers: '1214547', char: 'g' }).category).toBeUndefined();
});
