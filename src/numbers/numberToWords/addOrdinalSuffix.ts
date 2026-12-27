import { isString } from '../../_internal/typeGuards.js';

/** Apply the Persian ordinal ending, including the special cases for ی and سه. */
export const addOrdinalSuffix = (number?: string): string => {
  if (!isString(number)) {
    throw new TypeError('Kit: addOrdinalSuffix - The input must be string');
  }

  if (number.endsWith('ی')) {
    // biome-ignore lint/style/useTemplate: Preserve the original concatenation and coercion order.
    return number + ' اُم';
  }

  if (number.endsWith('سه')) {
    // biome-ignore lint/style/useTemplate: Preserve the original concatenation and coercion order.
    return number.slice(0, -2) + 'سوم';
  }

  // biome-ignore lint/style/useTemplate: Preserve the original concatenation and coercion order.
  return number + 'م';
};
