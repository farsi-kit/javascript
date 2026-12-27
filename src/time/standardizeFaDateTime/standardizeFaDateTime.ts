import { autoConvertDigitsToEN } from '../../digits/autoConvertDigitsToEN/autoConvertDigitsToEN.js';
import { zeroPad } from './zeroPad.js';

/**
 * Normalize a localized Jalali date and time.
 *
 * @category Time
 * @param datetime - Text such as the output of toLocaleString('fa-IR').
 * @returns Text in yyyy/mm/dd hh:mm:ss format with ASCII digits. Incomplete input is only cleaned.
 * @example
 * ```ts
 * standardizeFaDateTime('۱۴۰۲/۶/۳, ۲:۷:۹') // '1402/06/03 02:07:09'
 * ```
 */
export function standardizeFaDateTime(datetime: string): string {
  let cleaned = datetime
    .replace(/[‏،]/g, '')
    .replace(/\u200f/g, '')
    .replace(/\u200e/g, '')
    .replace(/\u200d/g, '')
    .replace(/,/g, '');

  cleaned = autoConvertDigitsToEN(cleaned);

  const [datePart, timePart] = cleaned.split(' ');
  if (!datePart || !timePart) {
    return cleaned;
  }

  const [yyyy, mmRaw, ddRaw] = datePart.split('/');
  if (!yyyy || !mmRaw || !ddRaw) {
    return cleaned;
  }

  const [hhRaw, mnRaw, ssRaw] = timePart.split(':');
  if (!hhRaw || !mnRaw || !ssRaw) {
    return cleaned;
  }

  const mm = zeroPad(mmRaw);
  const dd = zeroPad(ddRaw);
  const hh = zeroPad(hhRaw);
  const mn = zeroPad(mnRaw);
  const ss = zeroPad(ssRaw);

  return `${yyyy}/${mm}/${dd} ${hh}:${mn}:${ss}`;
}
