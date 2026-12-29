import { expect, it } from 'vitest';
import { KitError } from '../../_internal/kitError.js';
import { findCapitalByProvince } from './findCapitalByProvince.js';
import { IRAN_STATES } from './states.js';

it("should throw an error when there isn't any province", () => {
  expect(() => {
    findCapitalByProvince('random');
  }).toThrow();
});

it('should return the correct value', () => {
  expect(findCapitalByProvince('تهران')).toBe('تهران');
  expect(findCapitalByProvince('مرکزی')).toBe('اراک');
  expect(findCapitalByProvince('خراسان رضوی')).toBe('مشهد');
});

it('should work with arabic letter', () => {
  expect(findCapitalByProvince('خراسان رضوي')).toBe('مشهد');
});

it('covers 31 provinces and describes a failed lookup', () => {
  expect(IRAN_STATES.size).toBe(31);
  for (const [province, capital] of IRAN_STATES)
    expect(findCapitalByProvince(province)).toBe(capital);
  let error: unknown;
  try {
    findCapitalByProvince('');
  } catch (caught) {
    error = caught;
  }
  expect(error).toBeInstanceOf(KitError);
  expect(error).toMatchObject({
    name: 'KitError',
    subject: 'findCapitalByProvince',
    message: 'no province found',
  });
});
