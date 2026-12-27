import { describe, expect, it } from 'vitest';
import { getPhoneNumberPrefix } from '../getPhoneNumberPrefix/getPhoneNumberPrefix.js';
import { isPhoneNumberValid } from '../isPhoneNumberValid/isPhoneNumberValid.js';
import { prefixes } from '../isPhoneNumberValid/prefixes.js';
import { phoneNumberNormalizer } from '../phoneNumberNormalizer/phoneNumberNormalizer.js';
import { operators } from './operators.js';
import { phoneNumberDetail } from './phoneNumberDetail.js';

it('derives every validation prefix from the operator catalog', () => {
  expect([...prefixes].sort()).toEqual(Object.keys(operators).sort());
  expect(prefixes).toHaveLength(41);
  expect(new Set(Object.values(operators).map((item) => item.operator)).size).toBe(8);
});

it('preserves shared operator records and distinct plans within the same operator', () => {
  const shared = phoneNumberDetail('09300000000');
  expect(shared).not.toBeNull();
  expect(phoneNumberDetail('09330000000')).toBe(shared);
  expect(phoneNumberDetail('09040000000')).not.toBe(shared);
});

describe.each(['0', '+98', '0098', '98', ''])('dialing form "%s"', (start) => {
  it.each(Array.from({ length: 100 }, (_, i) => String(i + 900)))(
    'checks the complete workflow for prefix %s',
    (prefix) => {
      const suffix = `${prefix}0000000`;
      const mobile = start + suffix;
      const details = operators[prefix];
      expect(getPhoneNumberPrefix(mobile)).toBe(prefix);
      expect(isPhoneNumberValid(mobile)).toBe(Boolean(details));
      expect(phoneNumberDetail(mobile)).toStrictEqual(details ?? null);
      for (const token of ['0', '+98'] as const) {
        if (details) expect(phoneNumberNormalizer(mobile, token)).toBe(token + suffix);
        else
          expect(() => phoneNumberNormalizer(mobile, token)).toThrow(/^phone number is not valid$/);
      }
    },
  );
});
it('preserves local operator names, base provinces and SIM plans', () => {
  expect(phoneNumberDetail('09120000000')).toStrictEqual({
    base: 'تهران',
    province: ['البرز', 'زنجان', 'سمنان', 'قزوین', 'قم', 'برخی از شهرستان های استان مرکزی'],
    type: ['permanent'],
    operator: 'همراه اول',
  });
  expect(phoneNumberDetail('09040000000')).toStrictEqual({
    operator: 'ایرانسل',
    base: 'کشوری',
    province: [],
    model: 'سیم‌کارت کودک',
    type: ['credit'],
  });
  expect(phoneNumberDetail('09410000000')?.model).toBe('TD-LTE');
  expect(phoneNumberDetail('09240000000')?.operator).toBe('رایتل');
  expect(phoneNumberDetail('09990000000')?.operator).toBe('آپتل');
  expect(phoneNumberDetail('09320000000')?.operator).toBe('تالیا');
});

it.each([
  '',
  '+9809120000000',
  '0098 9120000000',
  '+989120000000\n',
  '۰۹۱۲۰۰۰۰۰۰۰',
  '02112345678',
  '0912-0000000',
  '91200000000',
])('rejects malformed or unnormalized input %j', (mobile) => {
  expect(getPhoneNumberPrefix(mobile)).toBe('');
  expect(isPhoneNumberValid(mobile)).toBe(false);
  expect(phoneNumberDetail(mobile)).toBeNull();
  expect(() => phoneNumberNormalizer(mobile, '0')).toThrow('phone number is not valid');
});
