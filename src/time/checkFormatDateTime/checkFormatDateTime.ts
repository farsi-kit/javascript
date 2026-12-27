/**
 * Check the yyyy/mm/dd hh:mm:ss format.
 *
 * @category Time
 * @param datetime - Text with ASCII digits.
 * @returns True if the format matches. Ranges such as 1 to 12 for months are not checked.
 * @example
 * ```ts
 * checkFormatDateTime('1400/03/18 12:2:4') // true
 * ```
 */
export function checkFormatDateTime(datetime: string): boolean {
  return /^[0-9]{4}\/[0-9]{1,2}\/[0-9]{1,2} [0-9]{1,2}:[0-9]{1,2}:[0-9]{1,2}$/.test(datetime);
}
