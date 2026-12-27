import { describe, expect, expectTypeOf, it } from 'vitest';
import { numberToWords } from '../numberToWords/numberToWords.js';
import { MAGNITUDE, TEN, UNITS } from './constants.js';
import type { WordsToNumberOptions } from './types.js';
import { wordsToNumber } from './wordsToNumber.js';

describe('WordsToNumber', () => {
  it('Should convert truly', () => {
    expect(wordsToNumber('منفی سه هزار')).toEqual(-3000);

    expect(wordsToNumber('سه هزار دویست و دوازده')).toEqual(3212);

    expect(wordsToNumber('دوازده هزار بیست دو')).toEqual(12022);

    expect(wordsToNumber('دوازده هزار بیست دو', { addCommas: true })).toEqual('12,022');

    expect(wordsToNumber('دوازده هزار و بیست و دو', { addCommas: true })).toEqual('12,022');
  });

  it('Should convert truly and convert to Arabic digits', () => {
    expect(wordsToNumber('منفی سه هزار', { digits: 'ar' })).toEqual('-٣٠٠٠');

    expect(wordsToNumber('سه هزار دویست و دوازده', { digits: 'ar' })).toEqual('٣٢١٢');

    expect(wordsToNumber('دوازده هزار بیست دو', { digits: 'ar' })).toEqual('١٢٠٢٢');

    expect(wordsToNumber('دوازده هزار بیست دو', { digits: 'ar', addCommas: true })).toEqual(
      '١٢,٠٢٢',
    );

    expect(wordsToNumber('دوازده هزار و بیست و دو', { digits: 'ar', addCommas: true })).toEqual(
      '١٢,٠٢٢',
    );

    expect(wordsToNumber('چهارصد پنجاه هزار', { digits: 'ar', addCommas: true })).toEqual(
      '٤٥٠,٠٠٠',
    );

    expect(wordsToNumber('چهارصد پنجاه هزار', { digits: 'ar' })).toEqual('٤٥٠٠٠٠');
  });

  it('Should convert with ordinal words', () => {
    expect(wordsToNumber('منفی ۳ هزار', { digits: 'fa', addCommas: true })).toEqual('-۳,۰۰۰');

    expect(wordsToNumber('منفی 3 هزار و 200', { digits: 'fa', addCommas: true })).toEqual('-۳,۲۰۰');

    expect(wordsToNumber('منفی سه هزارمین', { digits: 'fa', addCommas: true })).toEqual('-۳,۰۰۰');

    expect(wordsToNumber('منفی سه هزارمین', { digits: 'fa' })).toEqual('-۳۰۰۰');

    expect(wordsToNumber('منفی سه هزارمین')).toEqual(-3000);

    expect(wordsToNumber('منفی سه هزارم')).toEqual(-3000);

    expect(wordsToNumber('منفی سه هزارمین')).not.toEqual('-3000');

    expect(String(wordsToNumber('منفی سه هزارمین'))).toHaveLength(5);

    expect(wordsToNumber('منفی سی اُم')).toEqual(-30);
  });

  it('Should return empty string on empty input or undefined input', () => {
    expect(wordsToNumber('')).toBe('');
    expect(wordsToNumber('', { digits: 'fa', addCommas: true })).toEqual('');

    // @ts-expect-error Exercise invalid JavaScript input.
    expect(wordsToNumber()).toEqual('');
  });

  it('preserves the reference behavior for repeated or outer spaces', () => {
    expect(wordsToNumber('دو هزار')).toBe(2000);
    expect(wordsToNumber('دو  هزار')).toBeNaN();
    expect(wordsToNumber(' بیست و سه ')).toBeNaN();
  });

  describe('UNITS', () => {
    Array.from(UNITS.entries()).forEach(([key, value]) => {
      it(`Unit "${key}" => ${value}`, () => {
        expect(wordsToNumber(key)).toEqual(value);
      });
    });
  });

  describe('TEN', () => {
    Array.from(TEN.entries()).forEach(([key, value]) => {
      it(`Ten "${key}" => ${value}`, () => {
        expect(wordsToNumber(key)).toEqual(value);
      });
    });
  });

  describe('MAGNITUDE', () => {
    Array.from(MAGNITUDE.entries()).forEach(([key, value]) => {
      it(`Magnitude "${key}" => ${value}`, () => {
        expect(wordsToNumber(key)).toEqual(value);
      });
    });
  });

  describe('Non-Fuzzy Additional Tests', () => {
    it('Large spelled => 1,030,000', () => {
      expect(wordsToNumber('یک میلیون و سی هزار')).toEqual(1030000);
    });

    it('Negative large spelled => -1,030,000', () => {
      expect(wordsToNumber('منفی یک میلیون و سی هزار')).toEqual(-1030000);
    });

    it('Mixed text + numeric => -600', () => {
      expect(wordsToNumber('منفی چهارصد 200')).toEqual(-600);
    });

    it('Zero alone => 0', () => {
      expect(wordsToNumber('0')).toEqual(0);
    });

    it('Negative zero => 0', () => {
      expect(wordsToNumber('منفی صفر')).toEqual(0);
    });

    it('Already negative numeric => -999', () => {
      expect(wordsToNumber('-999')).toEqual(-999);
    });

    it('Large numeric => 999,999', () => {
      expect(wordsToNumber('نهصد نود نه هزار نهصد نود نه')).toEqual(999999);
    });

    it("'دهم هزار' => 10,000", () => {
      expect(wordsToNumber('دهم هزار', {})).toEqual(10000);
    });

    it('Random text => 0', () => {
      expect(wordsToNumber('سلام دنیا')).toEqual(0);
    });

    it('Negative random text => 0', () => {
      expect(wordsToNumber('منفی سلام دنیا')).toEqual(0);
    });
  });
});
describe('wordsToNumber (Auto Converter Options)', () => {
  describe('autoConvertDigitsToEn', () => {
    it('Arabic digits => 4567 when autoConvertDigitsToEn=true', () => {
      expect(
        wordsToNumber('٤٥٦٧', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(4567);
    });

    it('Persian digits => 123 when autoConvertDigitsToEn=true', () => {
      expect(
        wordsToNumber('۱۲۳', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(123);
    });

    it('Mixed Persian+Arabic digits => 1234', () => {
      expect(
        wordsToNumber('۱۲٣٤', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(1234);
    });

    it('Negative Arabic => -500', () => {
      expect(
        wordsToNumber('منفی ٥٠٠', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(-500);
    });

    it('Already English digits => 123', () => {
      expect(
        wordsToNumber('123', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(123);
    });

    it('Persian digits in spelled phrase => -120,000', () => {
      expect(
        wordsToNumber('منفی ۱۲۰ هزار', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(-120000);
    });

    it('Ordinal with Persian digits => 31', () => {
      expect(
        wordsToNumber('دهمین ۲۱', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(31);
    });

    it('Commas + Arabic digits => 45,678 => 45678', () => {
      expect(
        wordsToNumber('٤٥,٦٧٨', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(45678);
    });

    it('Arabic zero => 0', () => {
      expect(
        wordsToNumber('منفی ٠', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(0);
    });

    it('Partial spelled + Arabic => 450', () => {
      expect(
        wordsToNumber('چهارصد و ٥٠', {
          autoConvertDigitsToEn: true,
        }),
      ).toEqual(450);
    });
  });

  describe('autoConvertArabicCharsToPersian', () => {
    it("'ك','ي' => 'ک','ی' => parse -3", () => {
      expect(
        wordsToNumber('منفی سه كيلومتر', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(-3);
    });

    it('Mixed Arabic char => 1000', () => {
      expect(
        wordsToNumber('صك هزار', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(1000);
    });

    it("'بيست ك' => 20", () => {
      expect(
        wordsToNumber('بيست ك', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(20);
    });

    it("'كى' => 0", () => {
      expect(
        wordsToNumber('كى', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(0);
    });

    it('Negative with Arabic chars => 0', () => {
      expect(
        wordsToNumber('مَنفی كَباب', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(0);
    });

    it("'سه هزار ك دویست' => 3200", () => {
      expect(
        wordsToNumber('سه هزار ك دویست', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(3200);
    });

    it("'كیك میلیون' => 1,000,000", () => {
      expect(
        wordsToNumber('كیك میلیون', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(1000000);
    });

    it("'منفی چارصد یك' => -401", () => {
      expect(
        wordsToNumber('منفی چارصد یك', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(-401);
    });

    it('Negative ordinal => -1000', () => {
      expect(
        wordsToNumber('منفی هزارمين', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(-1000);
    });

    it("'كل چهارصد' => 400", () => {
      expect(
        wordsToNumber('كل چهارصد', {
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(400);
    });
  });

  describe('Combination: autoConvertDigitsToEn + autoConvertArabicCharsToPersian', () => {
    it('Arabic digits + Arabic char => 444', () => {
      expect(
        wordsToNumber('٤٤٤ ك', {
          autoConvertDigitsToEn: true,
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(444);
    });

    it('Negative => -200', () => {
      expect(
        wordsToNumber('منفی ٢٠٠ ك', {
          autoConvertDigitsToEn: true,
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(-200);
    });

    it('Ordinal + Arabic => 22', () => {
      expect(
        wordsToNumber('دهمین ١٢ ك', {
          autoConvertDigitsToEn: true,
          autoConvertArabicCharsToPersian: true,
        }),
      ).toEqual(22);
    });
  });
});

it('corrects misspelled words with fuzzy matching', () => {
  expect(wordsToNumber('یگصد و بنجاه هزار', { fuzzy: true })).toBe(150_000);
  expect(wordsToNumber('یگصد و بنجاه هزار')).toBe(1000);
});

it('converts Arabic letters on repeated calls', () => {
  const options = { autoConvertArabicCharsToPersian: true };
  expect([1, 2, 3].map(() => wordsToNumber('بيست', options))).toEqual([20, 20, 20]);
});

describe('round trip with numberToWords', () => {
  const read = (value: number, ordinal = false) =>
    wordsToNumber(numberToWords(value, { ordinal }) as string);

  it('reads every number up to 20000, negative numbers and ordinals', () => {
    const wrong: number[] = [];
    for (let i = 0; i <= 20_000; i++) {
      if (read(i) !== i || read(-i) !== 0 - i || (i > 0 && read(i, true) !== i)) wrong.push(i);
    }
    expect(wrong).toEqual([]);
  });

  it.each([1e3, 1e6, 1e9, 1e12, 1e15])('reads every group at scale %d', (scale) => {
    const wrong: number[] = [];
    for (let i = 1; i <= 999 && Number.isSafeInteger(i * scale); i++) {
      if (read(i * scale) !== i * scale) wrong.push(i * scale);
    }
    expect(wrong).toEqual([]);
  });

  it('reads large numbers with every group filled', () => {
    for (const value of [1_404_444, 987_654_321, 400_400_400_400, Number.MAX_SAFE_INTEGER])
      expect(read(value)).toBe(value);
  });
});

it.each([
  ['یک', 100],
  ['سه', 300],
  ['چهار', 400],
  ['پنج', 500],
  ['شش', 600],
  ['شیش', 600],
  ['هفت', 700],
  ['هشت', 800],
  ['نه', 900],
])('reads %s followed by a separate or half-spaced hundred', (digit, value) => {
  for (const space of [' ', '\u200c']) {
    expect(wordsToNumber(`${digit}${space}صد`)).toBe(value);
    expect(wordsToNumber(`${digit}${space}صد هزار و پنجاه`)).toBe(value * 1000 + 50);
  }
});

it('infers the result type from the options', () => {
  expectTypeOf(wordsToNumber).parameter(0).toBeString();
  expectTypeOf(wordsToNumber('یک')).toEqualTypeOf<number>();
  expectTypeOf(wordsToNumber('یک', {})).toEqualTypeOf<number>();
  expectTypeOf(wordsToNumber('یک', { fuzzy: true })).toEqualTypeOf<number>();
  expectTypeOf(wordsToNumber('یک', { addCommas: false })).toEqualTypeOf<number>();
  expectTypeOf(wordsToNumber('یک', { digits: 'en', addCommas: false })).toEqualTypeOf<number>();
  expectTypeOf(wordsToNumber('یک', { addCommas: true })).toEqualTypeOf<string>();
  expectTypeOf(wordsToNumber('یک', { digits: 'fa' })).toEqualTypeOf<string>();
  expectTypeOf(wordsToNumber('یک', { digits: 'ar', addCommas: true })).toEqualTypeOf<string>();
});

it('distinguishes empty, non-empty and possibly empty strings', () => {
  const parse = (input: string) => wordsToNumber(input);
  const parseChoice = (input: '' | 'یک') => wordsToNumber(input, { fuzzy: true });
  expectTypeOf(wordsToNumber('')).toEqualTypeOf<''>();
  expectTypeOf(wordsToNumber('', { digits: 'fa' })).toEqualTypeOf<''>();
  expectTypeOf(parse).returns.toEqualTypeOf<number | ''>();
  expectTypeOf(parseChoice).returns.toEqualTypeOf<number | ''>();
  expect(parse('')).toBe('');
  expect(parse('صفر')).toBe(0);
});

it('accepts options that are only known at runtime', () => {
  const parse = (input: string, options?: WordsToNumberOptions) => wordsToNumber(input, options);
  expectTypeOf(parse).returns.toEqualTypeOf<string | number>();
  expect(parse('دو هزار', { addCommas: true })).toBe('2,000');
  expect(parse('دو هزار', { digits: 'en' })).toBe(2000);
  expect(parse('', { digits: 'ar' })).toBe('');
});
