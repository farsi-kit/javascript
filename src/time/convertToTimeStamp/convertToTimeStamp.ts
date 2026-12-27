import { autoConvertDigitsToEN } from '../../digits/autoConvertDigitsToEN/autoConvertDigitsToEN.js';
import { jalaliToGregorian } from './jalaliToGregorian.js';

/** Convert a Jalali date and time to a timestamp in the local time zone of the runtime. */
export function convertToTimeStamp(datetime: string): number {
  const normalized: string = autoConvertDigitsToEN(datetime);

  const patternDateTime = /^(\d+)\/(\d+)\/(\d+) (\d+):(\d+):(\d+)$/;
  const match = normalized.match(patternDateTime);
  if (!match) {
    throw new TypeError('Kit: convertToTimeStamp - The input format must be yyyy/mm/dd hh:mm:ss');
  }

  const [, jyRaw, jmRaw, jdRaw, hhRaw, mnRaw, ssRaw] = match;
  const jy: number = parseInt(jyRaw, 10);
  const jm: number = parseInt(jmRaw, 10);
  const jd: number = parseInt(jdRaw, 10);
  const hh: number = parseInt(hhRaw, 10);
  const mn: number = parseInt(mnRaw, 10);
  const ss: number = parseInt(ssRaw, 10);

  const [gy, gM, gD] = jalaliToGregorian(jy, jm, jd);

  const date = new Date(gy, gM - 1, gD, hh, mn, ss);

  return date.getTime();
}
