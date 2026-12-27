import { expectTypeOf, it } from 'vitest';
import type { DigitsConverter as DigitSubpath } from './digits/index.js';
import type { DigitsConverter, NumberToWordsOptions } from './index.js';
import * as api from './index.js';

it('keeps root, category and function signatures aligned', () => {
  expectTypeOf<DigitsConverter>().toEqualTypeOf<DigitSubpath>();
  expectTypeOf(api.digitsEnToFa).toEqualTypeOf<DigitsConverter<number | string>>();
  expectTypeOf(api.digitsArToFa).toEqualTypeOf<DigitsConverter>();
  expectTypeOf(api.digitsFaToEn).toEqualTypeOf<DigitsConverter>();
  expectTypeOf(api.autoConvertDigitsToEN).toEqualTypeOf<(value: string) => string>();
  expectTypeOf(api.digitsEnToAr).toEqualTypeOf<DigitsConverter<number | string>>();
  expectTypeOf(api.digitsFaToAr).toEqualTypeOf<DigitsConverter>();
  expectTypeOf(api.digitsArToEn).toEqualTypeOf<DigitsConverter>();
  expectTypeOf(api.addCommas).toEqualTypeOf<(input: number | string) => string>();
  expectTypeOf(api.numberToWords).parameters.toEqualTypeOf<
    [number | string, NumberToWordsOptions?]
  >();
  expectTypeOf(api.numberToWords).returns.toMatchTypeOf<string | TypeError>();
  expectTypeOf(api.moneyWordsToNumber).returns.toEqualTypeOf<number>();
});
