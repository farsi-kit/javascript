import { expect, it } from 'vitest';
import { verifyIranianLegalId } from './verifyIranianLegalId.js';

it('Validation of Iranian Legal Number', () => {
  expect(verifyIranianLegalId(123000000)).toBeFalsy();
  expect(verifyIranianLegalId('123000000')).toBeFalsy();
  expect(verifyIranianLegalId(11111111111)).toBeFalsy();
  expect(verifyIranianLegalId('1111111111')).toBeFalsy();
  expect(verifyIranianLegalId(10380284792)).toBeFalsy();
  expect(verifyIranianLegalId(10380285692)).toBeFalsy();
  expect(verifyIranianLegalId('09748208301')).toBeFalsy();

  expect(verifyIranianLegalId(10380284790)).toBeTruthy();
  expect(verifyIranianLegalId('10380284790')).toBeTruthy();
});

it('returns undefined for empty input and rejects zero middle digits', () => {
  expect(verifyIranianLegalId('')).toBeUndefined();
  expect(verifyIranianLegalId(0)).toBeUndefined();
  expect(verifyIranianLegalId('00000000000')).toBe(false);
  expect(verifyIranianLegalId('10300000090')).toBe(false);
});

it('matches the reference by checking only the first eleven characters', () => {
  expect(verifyIranianLegalId('103802847900')).toBe(true);
  expect(verifyIranianLegalId('10380284790abc')).toBe(true);
  expect(verifyIranianLegalId('10380284792abc')).toBe(false);
});
