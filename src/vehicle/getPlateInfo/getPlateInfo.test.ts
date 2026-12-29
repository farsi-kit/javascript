import { expect, it } from 'vitest';
import { getPlateInfo } from './getPlateInfo.js';

it('reads both plate types', () => {
  expect(getPlateInfo({ numbers: '1214547', char: 'ب' })).toEqual({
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
  expect(getPlateInfo({ numbers: '12145478', char: undefined })).toEqual({
    type: 'Motorcycle',
    template: '121-45478',
    province: 'مرکز تهران',
    category: null,
    details: { digits: '45478', provinceCode: '121' },
  });
});
