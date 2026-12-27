import { isString } from '../../_internal/typeGuards.js';
import { checkFormatDateTime } from '../checkFormatDateTime/checkFormatDateTime.js';
import { convertToTimeStamp } from '../convertToTimeStamp/convertToTimeStamp.js';
import { getTimeNow } from '../getTimeNow/getTimeNow.js';
import { standardizeFaDateTime } from '../standardizeFaDateTime/standardizeFaDateTime.js';
import * as constants from './constants.js';

/**
 * Describe the difference between a Jalali date and now in Persian.
 *
 * @category Time
 * @param datetime - A Jalali date in yyyy/mm/dd hh:mm:ss format. Empty input means now.
 * @param since - The date to compare with.
 * @param timeZone - The IANA time zone of the date.
 * @returns Text such as 3 دقیقه قبل or حدود 5 روز بعد, with ASCII digits.
 * @throws TypeError if the input is not a string or the format is invalid.
 * @example
 * ```ts
 * timeAgo('1402/06/15 13:05:20', new Date('2023-09-06T09:38:20Z')) // '3 دقیقه قبل'
 * ```
 */
export function timeAgo(
  datetime: string = '',
  since: Date = new Date(),
  timeZone = 'Asia/Tehran',
): string {
  if (!isString(datetime)) {
    throw new TypeError('Kit: timeAgo - The input must be a string');
  }

  if (!datetime) {
    return 'اکنون';
  }

  const normalized = standardizeFaDateTime(datetime);

  if (!checkFormatDateTime(normalized)) {
    throw new TypeError('Kit: timeAgo - The input format must be yyyy/mm/dd hh:mm:ss');
  }

  const tsTimeNow = getTimeNow(timeZone, since);
  const tsDateTime = convertToTimeStamp(normalized);

  let elapsed = tsTimeNow - tsDateTime;

  if (Math.abs(elapsed) < constants.aroundNowMs) {
    return 'اکنون';
  }
  if (Math.abs(elapsed) <= constants.shortSecWindow) {
    return elapsed > 0 ? 'چند ثانیه قبل' : 'چند ثانیه بعد';
  }

  const prevOrNext: string = elapsed > 0 ? 'قبل' : 'بعد';
  elapsed = Math.abs(elapsed);

  if (elapsed < constants.minute) {
    return `${Math.round(elapsed / 1000)} ثانیه ${prevOrNext}`;
  } else if (elapsed < constants.hour) {
    return `${Math.round(elapsed / constants.minute)} دقیقه ${prevOrNext}`;
  } else if (elapsed < constants.day) {
    return `${Math.round(elapsed / constants.hour)} ساعت ${prevOrNext}`;
  } else if (elapsed < constants.week) {
    return `حدود ${Math.round(elapsed / constants.day)} روز ${prevOrNext}`;
  } else if (elapsed < constants.month) {
    return `حدود ${Math.round(elapsed / constants.week)} هفته ${prevOrNext}`;
  } else if (elapsed < constants.year) {
    return `حدود ${Math.round(elapsed / constants.month)} ماه ${prevOrNext}`;
  } else {
    return `حدود ${Math.round(elapsed / constants.year)} سال ${prevOrNext}`;
  }
}
