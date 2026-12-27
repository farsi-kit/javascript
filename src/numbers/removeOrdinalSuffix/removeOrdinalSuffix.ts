/**
 * Remove the Persian ordinal ending from the last word.
 *
 * A final ام or م is removed from any word, including words that are not numbers.
 *
 * @category Numbers
 * @param word - A word or phrase.
 * @returns The cardinal form. Empty input is returned unchanged.
 * @example
 * ```ts
 * removeOrdinalSuffix('چهل و سوم') // 'چهل و سه'
 * ```
 */
export const removeOrdinalSuffix = (word: string): string => {
  if (!word) return word;

  word = word.replace(/مین$/i, '').replace(/(ام| اُم)$/i, '');

  // The first matching ending wins, so order matters.
  const specialCases: Array<{ suffix: string; replacement: string }> = [
    { suffix: 'یکمین', replacement: 'یک' },
    { suffix: 'یکم', replacement: 'یک' },

    { suffix: 'دومین', replacement: 'دو' },
    { suffix: 'دوم', replacement: 'دو' },

    { suffix: 'سومین', replacement: 'سه' },
    { suffix: 'سوم', replacement: 'سه' },

    { suffix: 'چهارمین', replacement: 'چهار' },
    { suffix: 'چهارم', replacement: 'چهار' },

    { suffix: 'پنجمین', replacement: 'پنج' },
    { suffix: 'پنجم', replacement: 'پنج' },

    { suffix: 'ششمین', replacement: 'شش' },
    { suffix: 'ششم', replacement: 'شش' },

    { suffix: 'هفتمین', replacement: 'هفت' },
    { suffix: 'هفتم', replacement: 'هفت' },

    { suffix: 'هشتمین', replacement: 'هشت' },
    { suffix: 'هشتم', replacement: 'هشت' },

    { suffix: 'نهمین', replacement: 'نه' },
    { suffix: 'نهم', replacement: 'نه' },

    { suffix: 'دهمین', replacement: 'ده' },
    { suffix: 'دهم', replacement: 'ده' },

    { suffix: 'یازدهمین', replacement: 'یازده' },
    { suffix: 'یازدهم', replacement: 'یازده' },

    { suffix: 'دوازدهمین', replacement: 'دوازده' },
    { suffix: 'دوازدهم', replacement: 'دوازده' },

    { suffix: 'سیزدهمین', replacement: 'سیزده' },
    { suffix: 'سیزدهم', replacement: 'سیزده' },

    { suffix: 'چهاردهمین', replacement: 'چهارده' },
    { suffix: 'چهاردهم', replacement: 'چهارده' },

    { suffix: 'پانزدهمین', replacement: 'پانزده' },
    { suffix: 'پانزدهم', replacement: 'پانزده' },

    { suffix: 'شانزدهمین', replacement: 'شانزده' },
    { suffix: 'شانزدهم', replacement: 'شانزده' },

    { suffix: 'هفدهمین', replacement: 'هفده' },
    { suffix: 'هفدهم', replacement: 'هفده' },

    { suffix: 'هجدهمین', replacement: 'هجده' },
    { suffix: 'هجدهم', replacement: 'هجده' },

    { suffix: 'نوزدهمین', replacement: 'نوزده' },
    { suffix: 'نوزدهم', replacement: 'نوزده' },

    { suffix: 'بیستمین', replacement: 'بیست' },
    { suffix: 'بیستم', replacement: 'بیست' },

    { suffix: 'سیُمین', replacement: 'سی' },
    { suffix: 'سیُم', replacement: 'سی' },
    { suffix: 'سی‌امین', replacement: 'سی' },
    { suffix: 'سی‌ام', replacement: 'سی' },

    { suffix: 'صدمین', replacement: 'صد' },
    { suffix: 'صدم', replacement: 'صد' },
  ];

  for (const { suffix, replacement } of specialCases) {
    if (word.endsWith(suffix)) {
      word = word.slice(0, -suffix.length) + replacement;
      return word;
    }
  }

  if (word.endsWith('م')) {
    word = word.slice(0, -1);
  }

  return word;
};
