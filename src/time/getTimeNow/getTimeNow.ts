import { convertToTimeStamp } from '../convertToTimeStamp/convertToTimeStamp.js';
import { standardizeFaDateTime } from '../standardizeFaDateTime/standardizeFaDateTime.js';

/**
 * Get the current clock time of a time zone as a timestamp that timeAgo can compare.
 *
 * The clock time is interpreted in the local time zone of the runtime, so the value can differ from Date.now().
 *
 * @category Time
 * @param timeZone - An IANA time zone.
 * @param override - The date to use instead of the current time.
 * @returns A timestamp in milliseconds without the fraction of a second.
 * @example
 * ```ts
 * getTimeNow('Asia/Tehran', new Date(5000)) - getTimeNow('Asia/Tehran', new Date(0)) // 5000
 * ```
 */
export function getTimeNow(timeZone = 'Asia/Tehran', override: Date = new Date()): number {
  const faLocaleString = override.toLocaleString('fa-IR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone,
  });

  const cleanedNow = standardizeFaDateTime(faLocaleString);
  return convertToTimeStamp(cleanedNow);
}
