import { expect, it } from 'vitest';
import { quickCardNumberCheck } from './quickCardNumberCheck.js';

it.each([
  ['card 6037', true],
  ['card ۶۰۳۷', true],
  ['card ٦٠٣٧', true],
  ['603 701', false],
  ['', false],
])('checks %j', (text, found) => {
  expect(quickCardNumberCheck(text)).toBe(found);
});
