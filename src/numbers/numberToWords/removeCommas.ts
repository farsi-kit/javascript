import { isString } from '../../_internal/typeGuards.js';

/** Strip ASCII commas and coerce the remaining text using Number. */
export function removeCommas(value: string): number {
  if (!isString(value)) {
    throw new TypeError('Kit: removeCommas - The input must be string');
  }

  // biome-ignore lint/style/useTemplate: The archive requests the default primitive conversion hint.
  let result = '' + value;
  if (result.indexOf(',') !== -1) {
    result = result.replace(/,\s?/g, '');
  }

  return Number(result);
}
