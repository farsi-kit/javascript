import { expect, it } from 'vitest';
import { isShebaValid } from '../isShebaValid/isShebaValid.js';
import { shebaPattern, shebaPatternCode } from '../shebaPatterns.js';
import { getShebaInfo } from './getShebaInfo.js';

it('extracts account numbers from known layouts', () => {
  expect(getShebaInfo('IR790610000000700796858044')).toMatchObject({
    nickname: 'shahr',
    accountNumber: '700796858044',
    code: '061',
  });
  expect(getShebaInfo('IR820540102680020817909002')).toEqual({
    nickname: 'parsian',
    name: 'Parsian Bank',
    persianName: 'بانک پارسیان',
    code: '054',
    accountNumberAvailable: true,
    accountNumber: '020817909002',
    formattedAccountNumber: '002-00817909-002',
  });
  expect(getShebaInfo('IR550570022080013447370101')).toEqual({
    accountNumber: '220800134473701',
    accountNumberAvailable: true,
    code: '057',
    formattedAccountNumber: '220-800-13447370-1',
    name: 'Pasargad Bank',
    nickname: 'pasargad',
    persianName: 'بانک پاسارگاد',
  });
});

it('returns null for an invalid number', () => {
  expect(getShebaInfo('IR012345678901234567890123')).toBeNull();
  expect(getShebaInfo('IR012345678A01234567890123')).toBeNull();
});

it('requires the upper-case prefix that isShebaValid adds', () => {
  expect(isShebaValid('820540102680020817909002')).toBe(true);
  expect(getShebaInfo('820540102680020817909002')).toBeNull();
});

it('exports the Sheba patterns', () => {
  expect(shebaPattern.test('IR820540102680020817909002')).toBe(true);
  expect(shebaPatternCode.exec('IR820540102680020817909002')?.[1]).toBe('054');
});
