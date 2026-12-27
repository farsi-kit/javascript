import { describe, expect, it } from 'vitest';
import { isPhoneNumberValid } from './isPhoneNumberValid.js';

describe('Iranian Phone Number Validator', () => {
  it('Should return true', () => {
    expect(isPhoneNumberValid('09022002580')).toBeTruthy();
    expect(isPhoneNumberValid('09122002580')).toBeTruthy();
    expect(isPhoneNumberValid('09322002580')).toBeTruthy();
    expect(isPhoneNumberValid('09192002580')).toBeTruthy();
    expect(isPhoneNumberValid('09002002580')).toBeTruthy();
  });

  it('Should return true with different prefixes or without prefix', () => {
    expect(isPhoneNumberValid('+989022002580')).toBeTruthy();
    expect(isPhoneNumberValid('09022002580')).toBeTruthy();
    expect(isPhoneNumberValid('989022002580')).toBeTruthy();
    expect(isPhoneNumberValid('00989022002580')).toBeTruthy();
    expect(isPhoneNumberValid('9022002580')).toBeTruthy();
  });

  it('Should return false', () => {
    expect(isPhoneNumberValid('09802002580')).toBeFalsy();
  });
});

it.each(['0924', '0931', '0934'])('accepts the archived %s prefix', (prefix) => {
  expect(isPhoneNumberValid(`${prefix}0000000`)).toBe(true);
});
it.each(['۰۹۱۲۰۰۰۰۰۰۰', '0912 000 0000', '+9809120000000', ''])(
  'requires a supported format for %s',
  (input) => {
    expect(isPhoneNumberValid(input)).toBe(false);
  },
);
