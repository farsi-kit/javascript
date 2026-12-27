import { expect, it } from 'vitest';
import { standardizeFaDateTime } from './standardizeFaDateTime.js';

it.each([
  ['۱۴۰۲/۶/۳, ۲:۷:۹', '1402/06/03 02:07:09'],
  ['١٤٠٢/٠٦/٠٣، ٠٢:٠٧:٠٩', '1402/06/03 02:07:09'],
  ['\u200f1402/6/3 2:7:9\u200e', '1402/06/03 02:07:09'],
  ['۱۴۰۲/۶/۳', '1402/6/3'],
  ['۱۴۰۲/۶ ۲:۷:۹', '1402/6 2:7:9'],
  ['۱۴۰۲/۶/۳ ۲:۷', '1402/6/3 2:7'],
])('normalizes %j', (datetime, result) => {
  expect(standardizeFaDateTime(datetime)).toBe(result);
});
