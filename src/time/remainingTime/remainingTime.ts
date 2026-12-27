import { digitsEnToFa } from '../../digits/digitsEnToFa/digitsEnToFa.js';
import { getCurrentDateTime } from './getCurrentDateTime.js';
import type { IsFinished, RemainingTime, ToString } from './types.js';

/** Seconds in 365 days. */
const secondsInYear = 60 * 60 * 24 * 365;

/** Seconds in 30 days. */
const secondsInMonth = 60 * 60 * 24 * 30;

/** Seconds in a day. */
const secondsInDay = 60 * 60 * 24;

/** Seconds in an hour. */
const secondsInHour = 60 * 60 * 1;

/** Seconds in a minute. */
const secondsInMinute = 60 * 1;

/**
 * Calculate the time remaining until a date.
 *
 * @category Time
 * @param date - A Date or a value accepted by the Date constructor.
 * @returns Units from years to seconds, with a Persian toString. All units are zero after the date.
 * @throws TypeError if the date is invalid.
 * @example
 * ```ts
 * remainingTime('2018-04-12T10:30:51Z').isFinished // true
 * ```
 */
export function remainingTime(date: string | number | Date): RemainingTime & ToString & IsFinished {
  const dueDate = new Date(date);
  // biome-ignore lint/suspicious/noGlobalIsNan: Keep the original coercion of the input.
  if (isNaN(dueDate.getDate())) {
    throw new TypeError('Kit: remainingTime - The input must be a valid date');
  }
  const now = getCurrentDateTime();
  let remainingTime = Math.floor((Number(dueDate) - Number(now)) / 1000);

  if (Number(dueDate) - Number(now) <= 0) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      toString: () => {
        return '';
      },
      isFinished: true,
    };
  }

  const years = Math.floor(remainingTime / secondsInYear);
  remainingTime %= secondsInYear;

  const months = Math.floor(remainingTime / secondsInMonth);
  remainingTime %= secondsInMonth;

  const days = Math.floor(remainingTime / secondsInDay);
  remainingTime %= secondsInDay;

  const hours = Math.floor(remainingTime / secondsInHour);
  remainingTime %= secondsInHour;

  const minutes = Math.floor(remainingTime / secondsInMinute);
  remainingTime %= secondsInMinute;

  const seconds = remainingTime;

  return {
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
    toString: () => {
      return toString({ years, months, days, hours, minutes, seconds });
    },
    isFinished: false,
  };
}

/** Join nonzero units in Persian. */
// biome-ignore lint/suspicious/noShadowRestrictedNames: This private function only formats the remaining time.
const toString = (remainingTime: RemainingTime): string => {
  const { years, months, days, hours, minutes, seconds } = remainingTime;
  const result: string[] = [];

  if (years > 0) result.push(`${years} سال`);
  if (months > 0) result.push(`${months} ماه`);
  if (days > 0) result.push(`${days} روز`);
  if (hours > 0) result.push(`${hours} ساعت`);
  if (minutes > 0) result.push(`${minutes} دقیقه`);
  if (seconds > 0) result.push(`${seconds} ثانیه`);

  return digitsEnToFa(result.join(' و '));
};
