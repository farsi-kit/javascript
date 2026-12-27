import { digitsArToEn } from '../../digits/autoConvertDigitsToEN/digitsArToEn.js';
import { digitsFaToEn } from '../../digits/digitsFaToEn/digitsFaToEn.js';
import { cleanCardNumber } from '../cleanCardNumber/cleanCardNumber.js';
import { extractContext } from '../extractContext/extractContext.js';
import { getBankNameFromCardNumber } from '../getBankNameFromCardNumber/getBankNameFromCardNumber.js';
import { isValidCardNumberFormat } from '../isValidCardNumberFormat/isValidCardNumberFormat.js';
import { shouldUseFuzzyMatching } from '../shouldUseFuzzyMatching/shouldUseFuzzyMatching.js';
import { verifyCardNumber } from '../verifyCardNumber/verifyCardNumber.js';
import { defaultFuzzyConfig } from './constants.js';
import type {
  ExtractCardNumber,
  ExtractCardNumberOptions,
  ExtractCardNumberWithBank,
  ExtractCardNumberWithContext,
  ExtractCardNumberWithValidation,
} from './types.js';

/** Normalize a match and add the requested fields, or return null if it is not a card number. */
export function processCardNumberMatch(
  matchedCardNumber: string,
  index: number,
  startIndex: number,
  endIndex: number,
  originalText: string,
  options: ExtractCardNumberOptions,
): ExtractCardNumber | null {
  let base = matchedCardNumber;
  // biome-ignore lint/complexity/noUselessEscapeInRegex: Keep the original pattern unchanged.
  const leadingSep = base.match(/^[\s_.\*\-]+/);
  // biome-ignore lint/complexity/noUselessEscapeInRegex: Keep the original pattern unchanged.
  const trailingSep = base.match(/[\s_.\*\-]+$/);
  const leadingLen = leadingSep ? leadingSep[0].length : 0;
  const trailingLen = trailingSep ? trailingSep[0].length : 0;
  if (leadingLen || trailingLen) {
    startIndex += leadingLen;
    endIndex -= trailingLen;
    base = base.slice(leadingLen, base.length - trailingLen);
  }
  let cardNumber = cleanCardNumber(base);

  if (options.enableFuzzyMatching && shouldUseFuzzyMatching(cardNumber, defaultFuzzyConfig)) {
    const digitCount = (cardNumber.match(/\d/g) || []).length;
    // A partially masked number needs at least 12 visible digits.
    if (digitCount < 12) {
      return null;
    }
  }

  cardNumber = digitsFaToEn(cardNumber) as string;
  cardNumber = digitsArToEn(cardNumber) as string;

  if (!options.enableFuzzyMatching && !isValidCardNumberFormat(cardNumber)) {
    return null;
  }

  const result: ExtractCardNumber = {
    index,
    base,
    pure: cardNumber,
    startIndex,
    endIndex,
  } as ExtractCardNumber;

  if (options.checkValidation) {
    (result as ExtractCardNumberWithValidation).isValid = verifyCardNumber(cardNumber) || false;
  }

  if (options.detectBankNumber) {
    try {
      // biome-ignore lint/style/noNonNullAssertion: The value is checked before this lookup.
      (result as ExtractCardNumberWithBank).bankName = getBankNameFromCardNumber(cardNumber)!;
    } catch {
      (result as ExtractCardNumberWithBank).bankName = null;
    }
  }

  if (options.includeContext) {
    const contextLength = options.contextLength || 20;
    (result as ExtractCardNumberWithContext).context = extractContext(
      originalText,
      startIndex,
      endIndex,
      contextLength,
    );
  }

  return result;
}
