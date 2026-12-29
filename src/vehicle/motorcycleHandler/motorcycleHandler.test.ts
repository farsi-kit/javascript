import { expect, it } from 'vitest';
import { motorcycleHandler } from './motorcycleHandler.js';

it('reads the province and parts', () => {
  expect(motorcycleHandler({ numbers: '12145478', char: undefined })).toEqual({
    type: 'Motorcycle',
    template: '121-45478',
    province: 'مرکز تهران',
    category: null,
    details: { digits: '45478', provinceCode: '121' },
  });
});

it('returns null for an unknown province', () => {
  expect(motorcycleHandler({ numbers: '10045118', char: undefined })).toEqual({
    type: 'Motorcycle',
    template: '100-45118',
    province: null,
    category: null,
    details: { digits: '45118', provinceCode: '100' },
  });
});
