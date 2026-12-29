import { expect, it } from 'vitest';
import { getPlateInfo } from '../getPlateInfo/getPlateInfo.js';
import { isPlateNumberValid } from './isPlateNumberValid.js';
import { isPlateValid } from './isPlateValid.js';

it.each([
  ['1214547', 'ب', true],
  ['1214510', 'ب', true],
  ['12145478', undefined, true],
  ['1214501', undefined, false],
  ['1245147', 'g', false],
  ['1245150', 'الف', false],
  ['10045118', undefined, false],
  ['1204547', 'ب', false],
])('checks %s with letter %s', (numbers, char, valid) => {
  expect(isPlateValid(getPlateInfo({ numbers, char }), numbers)).toBe(valid);
});

it('requires a province for a car', () => {
  const info = { ...getPlateInfo({ numbers: '1245150', char: 'الف' }) };
  expect(info).toMatchObject({ province: null, category: 'دولتی' });
  expect(isPlateValid(info, '1245151')).toBe(false);
});

it.each([
  ['1234560', true],
  ['12345678', true],
  ['12345670', true],
  ['1230567', false],
  ['12305678', false],
  ['1ی23456', false],
  ['1234f560', false],
  ['123450d0', false],
])('checks the digits of %s', (numbers, valid) => {
  expect(isPlateNumberValid(numbers)).toBe(valid);
});
