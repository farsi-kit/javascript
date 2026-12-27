import { expect, it } from 'vitest';
import { toPersianChars } from './toPersianChars.js';

it('toPersianChars', () => {
  expect(toPersianChars('علي')).toEqual('علی');
  expect(toPersianChars('تلفن همراه')).toEqual('تلفن همراه');
  expect(toPersianChars('')).toBeFalsy();
});

it('preserves multiple templates and normalizes letters outside them', () => {
  expect(toPersianChars('كلي {{ي}} و {{ك}}')).toBe('کلی {{ي}} و {{ك}}');
});
