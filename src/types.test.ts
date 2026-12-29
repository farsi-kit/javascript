import { expectTypeOf, it } from 'vitest';
import type { DigitsConverter as DigitSubpath } from './digits/index.js';
import type { CardBank, DigitsConverter, NumberToWordsOptions, OperatorModel } from './index.js';
import * as api from './index.js';
import type { OperatorModel as PhoneSubpath } from './phone/index.js';

it('keeps root, category and function signatures aligned', () => {
  expectTypeOf<DigitsConverter>().toEqualTypeOf<DigitSubpath>();
  expectTypeOf<OperatorModel>().toEqualTypeOf<PhoneSubpath>();
  expectTypeOf<OperatorModel>().toEqualTypeOf<{
    base: string;
    province: string[];
    operator: string;
    model?: string;
    type: ('permanent' | 'credit')[];
  }>();
  expectTypeOf(api.digitsEnToFa).toEqualTypeOf<DigitsConverter<number | string>>();
  expectTypeOf(api.digitsArToFa).toEqualTypeOf<DigitsConverter>();
  expectTypeOf(api.digitsFaToEn).toEqualTypeOf<DigitsConverter>();
  expectTypeOf(api.autoConvertDigitsToEN).toEqualTypeOf<(value: string) => string>();
  expectTypeOf(api.toPersianChars).toEqualTypeOf<(str: string) => string>();
  expectTypeOf(api.normalizeText).toEqualTypeOf<(text: string) => string>();
  expectTypeOf(api.addCommas).toEqualTypeOf<(input: number | string) => string>();
  expectTypeOf(api.numberToWords).parameters.toEqualTypeOf<
    [number | string, NumberToWordsOptions?]
  >();
  expectTypeOf(api.numberToWords).returns.toMatchTypeOf<string | TypeError>();
  expectTypeOf(api.phoneNumberDetail).toEqualTypeOf<(mobile: string) => OperatorModel | null>();
  expectTypeOf(api.phoneNumberNormalizer).toEqualTypeOf<
    (mobile: string, token: '0' | '+98') => string
  >();
  expectTypeOf(api.getPhoneNumberPrefix).toEqualTypeOf<(mobile: string) => string>();
  expectTypeOf(api.isPhoneNumberValid).toEqualTypeOf<(mobile: string) => boolean>();
  expectTypeOf(api.cardDigits).toEqualTypeOf<(input: string) => string>();
  expectTypeOf(api.bankTitle).toEqualTypeOf<(bank: CardBank, locale: string) => string>();
  expectTypeOf(api.resolveCardBank).toEqualTypeOf<(input: string) => CardBank | null>();
  expectTypeOf(api.verifyCardNumber).toEqualTypeOf<
    (digits: number | string) => boolean | undefined
  >();
});

it('keeps the signatures of the validators and parsers', () => {
  expectTypeOf(api.digitsEnToAr).toEqualTypeOf<DigitsConverter<number | string>>();
  expectTypeOf(api.digitsFaToAr).toEqualTypeOf<DigitsConverter>();
  expectTypeOf(api.isFarsi).toEqualTypeOf<typeof api.isPersian>();
  expectTypeOf(api.verifyIranianNationalId).returns.toEqualTypeOf<boolean>();
  expectTypeOf(api.verifyIranianLegalId).returns.toEqualTypeOf<boolean | undefined>();
  expectTypeOf(api.getBankNameFromCardNumber).returns.toEqualTypeOf<string | null | undefined>();
  expectTypeOf(api.moneyWordsToNumber).returns.toEqualTypeOf<number>();
  expectTypeOf(api.findCapitalByProvince).toEqualTypeOf<(state: string) => string>();
  expectTypeOf(api.timeAgo).parameters.toEqualTypeOf<[string?, Date?, string?]>();
});
